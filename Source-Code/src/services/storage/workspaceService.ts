import { err, ok, type AppSettings, type Category, type Result } from '@/types';

import { recordsService, type RecordsService } from '../records/recordsService';
import { settingsService, type SettingsService } from '../settings/settingsService';

export interface WorkspaceBootstrapData {
  settings: AppSettings;
  categories: Category[];
  recordCount: number;
}

export interface WorkspaceService {
  bootstrap(): Promise<Result<WorkspaceBootstrapData>>;
}

export interface WorkspaceServiceDeps {
  settings: SettingsService;
  records: RecordsService;
}

export function createWorkspaceService(
  deps: WorkspaceServiceDeps = { settings: settingsService, records: recordsService },
): WorkspaceService {
  return {
    async bootstrap() {
      const [settingsResult, categoriesResult, countResult] = await Promise.all([
        deps.settings.load(),
        deps.records.listCategories(),
        deps.records.countActive(),
      ]);

      if (!settingsResult.ok) {
        return err(settingsResult.error);
      }
      if (!categoriesResult.ok) {
        return err(categoriesResult.error);
      }
      if (!countResult.ok) {
        return err(countResult.error);
      }

      return ok({
        settings: settingsResult.value,
        categories: categoriesResult.value,
        recordCount: countResult.value,
      });
    },
  };
}

export const workspaceService = createWorkspaceService();
