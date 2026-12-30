import { z } from 'zod';

export const themeModeSchema = z.enum(['system', 'light', 'dark']);
export type ThemeModeSetting = z.infer<typeof themeModeSchema>;

export const autoLockTimeoutSchema = z.enum(['immediate', '1m', '5m', '15m', 'never']);
export type AutoLockTimeout = z.infer<typeof autoLockTimeoutSchema>;

export const categorySchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(60),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  icon: z.string().min(1).max(40),
  isDefault: z.boolean(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});
export type Category = z.infer<typeof categorySchema>;

export const recordInputSchema = z.object({
  title: z.string().trim().min(1).max(120),
  expression: z.string().trim().min(1).max(500),
  resultValue: z.string().trim().min(1).max(120),
  categoryId: z.string().min(1).nullable(),
  notes: z.string().max(2000).default(''),
  isPinned: z.boolean().default(false),
});
export type RecordInput = z.infer<typeof recordInputSchema>;

export interface SafeCalRecord extends RecordInput {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface PresetRecord {
  id: string;
  name: string;
  expressionTemplate: string;
  categoryId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  hasOnboarded: boolean;
  themeMode: ThemeModeSetting;
  lockEnabled: boolean;
  biometricsEnabled: boolean;
  autoLockTimeout: AutoLockTimeout;
  precisionDigits: number;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  hasOnboarded: false,
  themeMode: 'system',
  lockEnabled: false,
  biometricsEnabled: false,
  autoLockTimeout: '5m',
  precisionDigits: 6,
};

export interface AuditLogEntry {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  summary: string;
  createdAt: string;
}
