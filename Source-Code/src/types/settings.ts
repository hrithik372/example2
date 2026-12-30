import { z } from 'zod';

export const themeModeSchema = z.enum(['system', 'light', 'dark']);
export type ThemeMode = z.infer<typeof themeModeSchema>;
export type ResolvedScheme = 'light' | 'dark';

export const autoLockTimeoutSchema = z.enum(['immediate', '1m', '5m', '15m', 'never']);
export type AutoLockTimeout = z.infer<typeof autoLockTimeoutSchema>;

export const precisionDigitsSchema = z.number().int().min(0).max(12);

export const appSettingsSchema = z.object({
  hasOnboarded: z.boolean(),
  themeMode: themeModeSchema,
  lockEnabled: z.boolean(),
  biometricsEnabled: z.boolean(),
  autoLockTimeout: autoLockTimeoutSchema,
  precisionDigits: precisionDigitsSchema,
});

export type AppSettings = z.infer<typeof appSettingsSchema>;
export type AppSettingKey = keyof AppSettings;

export const DEFAULT_APP_SETTINGS: AppSettings = {
  hasOnboarded: false,
  themeMode: 'system',
  lockEnabled: false,
  biometricsEnabled: false,
  autoLockTimeout: '5m',
  precisionDigits: 6,
};
