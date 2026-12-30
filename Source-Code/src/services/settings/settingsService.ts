import { getDatabase, loadAppSettings, saveSetting, type DatabaseExecutor } from '@/db';
import {
  appSettingsSchema,
  err,
  ok,
  toAppError,
  type AppSettingKey,
  type AppSettings,
  type Result,
} from '@/types';

export interface SettingsService {
  load(): Promise<Result<AppSettings>>;
  update<K extends AppSettingKey>(key: K, value: AppSettings[K]): Promise<Result<AppSettings[K]>>;
}

export function createSettingsService(
  resolveDb: () => Promise<DatabaseExecutor> = getDatabase,
): SettingsService {
  return {
    async load() {
      try {
        const db = await resolveDb();
        const settings = await loadAppSettings(db);
        return ok(settings);
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to load workspace settings.'));
      }
    },

    async update(key, value) {
      const fieldSchema = appSettingsSchema.shape[key];
      const parsed = fieldSchema.safeParse(value);
      if (!parsed.success) {
        return err({
          code: 'VALIDATION_ERROR',
          message: `Invalid value for setting "${key}".`,
          cause: parsed.error,
        });
      }

      try {
        const db = await resolveDb();
        await saveSetting(db, key, parsed.data as AppSettings[typeof key]);
        return ok(parsed.data as AppSettings[typeof key]);
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', `Failed to save setting "${key}".`));
      }
    },
  };
}

export const settingsService = createSettingsService();
