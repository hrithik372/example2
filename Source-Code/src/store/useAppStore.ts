import { create } from 'zustand';

import {
  countActiveRecords,
  getDatabase,
  listCategories,
  loadAppSettings,
  saveSetting,
} from '@/db';
import { DEFAULT_APP_SETTINGS, type AppSettings, type Category } from '@/types';

export type BootstrapStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface AppStoreState {
  bootstrapStatus: BootstrapStatus;
  bootstrapError: string | null;
  settings: AppSettings;
  isLocked: boolean;
  categories: Category[];
  recordCount: number;
  bootstrap: () => Promise<void>;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => Promise<void>;
  setLocked: (locked: boolean) => void;
  refreshCounts: () => Promise<void>;
}

export const useAppStore = create<AppStoreState>((set, get) => ({
  bootstrapStatus: 'idle',
  bootstrapError: null,
  settings: DEFAULT_APP_SETTINGS,
  isLocked: false,
  categories: [],
  recordCount: 0,

  async bootstrap() {
    if (get().bootstrapStatus === 'loading') {
      return;
    }

    set({ bootstrapStatus: 'loading', bootstrapError: null });
    try {
      const db = await getDatabase();
      const [settings, categories, recordCount] = await Promise.all([
        loadAppSettings(db),
        listCategories(db),
        countActiveRecords(db),
      ]);

      set({
        bootstrapStatus: 'ready',
        bootstrapError: null,
        settings,
        categories,
        recordCount,
        isLocked: settings.lockEnabled,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to initialize local database.';
      set({
        bootstrapStatus: 'error',
        bootstrapError: message,
      });
    }
  },

  async updateSetting(key, value) {
    const db = await getDatabase();
    await saveSetting(db, key, value);
    set((state) => ({
      settings: {
        ...state.settings,
        [key]: value,
      },
      isLocked: key === 'lockEnabled' && value === false ? false : state.isLocked,
    }));
  },

  setLocked(locked) {
    set({ isLocked: locked });
  },

  async refreshCounts() {
    const db = await getDatabase();
    const recordCount = await countActiveRecords(db);
    set({ recordCount });
  },
}));
