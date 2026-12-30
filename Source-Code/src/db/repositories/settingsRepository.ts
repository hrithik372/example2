import {
  DEFAULT_APP_SETTINGS,
  autoLockTimeoutSchema,
  precisionDigitsSchema,
  themeModeSchema,
  type AppSettingKey,
  type AppSettings,
} from '@/types';

import type { DatabaseExecutor } from '../types';

interface SettingRow {
  key: string;
  value: string;
}

export async function loadAppSettings(db: DatabaseExecutor): Promise<AppSettings> {
  const rows = await db.getAllAsync<SettingRow>('SELECT key, value FROM settings');
  const map = new Map(rows.map((row) => [row.key, row.value]));

  const parsedTheme = themeModeSchema.safeParse(map.get('themeMode'));
  const parsedTimeout = autoLockTimeoutSchema.safeParse(map.get('autoLockTimeout'));
  const parsedPrecision = precisionDigitsSchema.safeParse(Number(map.get('precisionDigits')));

  return {
    hasOnboarded: map.get('hasOnboarded') === 'true',
    themeMode: parsedTheme.success ? parsedTheme.data : DEFAULT_APP_SETTINGS.themeMode,
    lockEnabled: map.get('lockEnabled') === 'true',
    biometricsEnabled: map.get('biometricsEnabled') === 'true',
    autoLockTimeout: parsedTimeout.success
      ? parsedTimeout.data
      : DEFAULT_APP_SETTINGS.autoLockTimeout,
    precisionDigits: parsedPrecision.success
      ? parsedPrecision.data
      : DEFAULT_APP_SETTINGS.precisionDigits,
  };
}

export async function saveSetting<K extends AppSettingKey>(
  db: DatabaseExecutor,
  key: K,
  value: AppSettings[K],
): Promise<void> {
  const now = new Date().toISOString();
  await db.runAsync(
    `INSERT INTO settings (key, value, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    [key, String(value), now],
  );
}
