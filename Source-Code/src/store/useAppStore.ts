import { create } from 'zustand';

import {
  logger,
  recordsService,
  settingsService,
  workspaceService,
  type LoggerService,
  type RecordsService,
  type SettingsService,
  type WorkspaceService,
} from '@/services';
import {
  DEFAULT_APP_SETTINGS,
  type AppError,
  type AppSettingKey,
  type AppSettings,
  type AsyncStatus,
  type Category,
  type Result,
} from '@/types';

export interface AppStoreServices {
  workspace: WorkspaceService;
  settings: SettingsService;
  records: RecordsService;
  logger: LoggerService;
}

export interface AppStoreState {
  bootstrapStatus: AsyncStatus;
  bootstrapError: string | null;
  lastError: AppError | null;
  settings: AppSettings;
  isLocked: boolean;
  categories: Category[];
  recordCount: number;
  bootstrap: () => Promise<void>;
  updateSetting: <K extends AppSettingKey>(
    key: K,
    value: AppSettings[K],
  ) => Promise<Result<AppSettings[K]>>;
  setLocked: (locked: boolean) => void;
  refreshCounts: () => Promise<Result<number>>;
  clearLastError: () => void;
}

const defaultServices: AppStoreServices = {
  workspace: workspaceService,
  settings: settingsService,
  records: recordsService,
  logger,
};

export function createAppStore(services: AppStoreServices = defaultServices) {
  return create<AppStoreState>((set, get) => ({
    bootstrapStatus: 'idle',
    bootstrapError: null,
    lastError: null,
    settings: DEFAULT_APP_SETTINGS,
    isLocked: false,
    categories: [],
    recordCount: 0,

    async bootstrap() {
      if (get().bootstrapStatus === 'loading') {
        return;
      }

      set({ bootstrapStatus: 'loading', bootstrapError: null, lastError: null });
      const result = await services.workspace.bootstrap();

      if (!result.ok) {
        services.logger.error('AppStore', 'Workspace bootstrap failed', {
          code: result.error.code,
          message: result.error.message,
        });
        set({
          bootstrapStatus: 'error',
          bootstrapError: result.error.message,
          lastError: result.error,
        });
        return;
      }

      set({
        bootstrapStatus: 'ready',
        bootstrapError: null,
        lastError: null,
        settings: result.value.settings,
        categories: result.value.categories,
        recordCount: result.value.recordCount,
        isLocked: result.value.settings.lockEnabled,
      });
    },

    async updateSetting(key, value) {
      const result = await services.settings.update(key, value);
      if (!result.ok) {
        services.logger.warn('AppStore', 'Failed to update setting', {
          key,
          code: result.error.code,
        });
        set({ lastError: result.error });
        return result;
      }

      set((state) => ({
        lastError: null,
        settings: {
          ...state.settings,
          [key]: result.value,
        },
        isLocked: key === 'lockEnabled' && result.value === false ? false : state.isLocked,
      }));
      return result;
    },

    setLocked(locked) {
      set({ isLocked: locked });
    },

    async refreshCounts() {
      const result = await services.records.countActive();
      if (!result.ok) {
        services.logger.warn('AppStore', 'Failed to refresh record count', {
          code: result.error.code,
        });
        set({ lastError: result.error });
        return result;
      }
      set({ recordCount: result.value, lastError: null });
      return result;
    },

    clearLastError() {
      set({ lastError: null });
    },
  }));
}

export const useAppStore = createAppStore();

export const useSettings = () => useAppStore((state) => state.settings);
export const useCategories = () => useAppStore((state) => state.categories);
export const useRecordCount = () => useAppStore((state) => state.recordCount);
export const useIsLocked = () => useAppStore((state) => state.isLocked);
export const useBootstrapStatus = () => useAppStore((state) => state.bootstrapStatus);
