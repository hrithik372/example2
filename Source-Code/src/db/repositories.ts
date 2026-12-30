import {
  DEFAULT_APP_SETTINGS,
  autoLockTimeoutSchema,
  themeModeSchema,
  type AppSettings,
  type Category,
  type RecordInput,
  type SafeCalRecord,
} from '@/types';

import type { DatabaseExecutor } from './types';

interface CategoryRow {
  id: string;
  name: string;
  color: string;
  icon: string;
  is_default: number;
  created_at: string;
  updated_at: string;
}

interface RecordRow {
  id: string;
  title: string;
  expression: string;
  result_value: string;
  category_id: string | null;
  notes: string;
  is_pinned: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

interface SettingRow {
  key: string;
  value: string;
}

function mapCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    name: row.name,
    color: row.color,
    icon: row.icon,
    isDefault: row.is_default === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapRecord(row: RecordRow): SafeCalRecord {
  return {
    id: row.id,
    title: row.title,
    expression: row.expression,
    resultValue: row.result_value,
    categoryId: row.category_id,
    notes: row.notes,
    isPinned: row.is_pinned === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  };
}

export function generateId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${random}`;
}

export async function listCategories(db: DatabaseExecutor): Promise<Category[]> {
  const rows = await db.getAllAsync<CategoryRow>(
    'SELECT * FROM categories ORDER BY is_default DESC, name ASC',
  );
  return rows.map(mapCategory);
}

export async function listActiveRecords(db: DatabaseExecutor, limit = 50): Promise<SafeCalRecord[]> {
  const rows = await db.getAllAsync<RecordRow>(
    `SELECT * FROM records
     WHERE deleted_at IS NULL
     ORDER BY is_pinned DESC, updated_at DESC
     LIMIT ?`,
    [limit],
  );
  return rows.map(mapRecord);
}

export async function countActiveRecords(db: DatabaseExecutor): Promise<number> {
  const row = await db.getFirstAsync<{ total: number }>(
    'SELECT COUNT(*) AS total FROM records WHERE deleted_at IS NULL',
  );
  return row?.total ?? 0;
}

export async function createRecord(db: DatabaseExecutor, input: RecordInput): Promise<SafeCalRecord> {
  const now = new Date().toISOString();
  const id = generateId('rec');
  await db.runAsync(
    `INSERT INTO records (
      id, title, expression, result_value, category_id, notes, is_pinned, created_at, updated_at, deleted_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)`,
    [
      id,
      input.title,
      input.expression,
      input.resultValue,
      input.categoryId,
      input.notes,
      input.isPinned ? 1 : 0,
      now,
      now,
    ],
  );

  return {
    ...input,
    id,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
  };
}

export async function softDeleteRecord(db: DatabaseExecutor, id: string): Promise<void> {
  const now = new Date().toISOString();
  await db.runAsync('UPDATE records SET deleted_at = ?, updated_at = ? WHERE id = ?', [
    now,
    now,
    id,
  ]);
}

export async function loadAppSettings(db: DatabaseExecutor): Promise<AppSettings> {
  const rows = await db.getAllAsync<SettingRow>('SELECT key, value FROM settings');
  const map = new Map(rows.map((row) => [row.key, row.value]));

  const parsedTheme = themeModeSchema.safeParse(map.get('themeMode'));
  const parsedTimeout = autoLockTimeoutSchema.safeParse(map.get('autoLockTimeout'));
  const parsedPrecision = Number(map.get('precisionDigits'));

  return {
    hasOnboarded: map.get('hasOnboarded') === 'true',
    themeMode: parsedTheme.success ? parsedTheme.data : DEFAULT_APP_SETTINGS.themeMode,
    lockEnabled: map.get('lockEnabled') === 'true',
    biometricsEnabled: map.get('biometricsEnabled') === 'true',
    autoLockTimeout: parsedTimeout.success
      ? parsedTimeout.data
      : DEFAULT_APP_SETTINGS.autoLockTimeout,
    precisionDigits:
      Number.isInteger(parsedPrecision) && parsedPrecision >= 0 && parsedPrecision <= 12
        ? parsedPrecision
        : DEFAULT_APP_SETTINGS.precisionDigits,
  };
}

export async function saveSetting(
  db: DatabaseExecutor,
  key: keyof AppSettings,
  value: AppSettings[keyof AppSettings],
): Promise<void> {
  const now = new Date().toISOString();
  await db.runAsync(
    `INSERT INTO settings (key, value, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    [key, String(value), now],
  );
}
