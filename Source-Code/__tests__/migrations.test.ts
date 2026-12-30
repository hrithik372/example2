import { runMigrations } from '@/db/migrate';
import { loadAppSettings, saveSetting } from '@/db/repositories';
import type { DatabaseExecutor, Migration, SqlValue } from '@/db/types';
import { DEFAULT_APP_SETTINGS } from '@/types';

function createFakeExecutor() {
  const executedSql: string[] = [];
  const appliedVersions = new Map<number, { version: number; name: string }>();
  const settingsMap = new Map<string, string>();
  let failNextTransaction = false;

  const db: DatabaseExecutor = {
    async execAsync(sql: string) {
      executedSql.push(sql);
    },
    async runAsync(sql: string, params: SqlValue[] = []) {
      executedSql.push(sql);
      if (sql.includes('INSERT INTO schema_migrations')) {
        const version = Number(params[0]);
        const name = String(params[1]);
        appliedVersions.set(version, { version, name });
        return { changes: 1, lastInsertRowId: version };
      }
      if (sql.includes('INSERT INTO settings')) {
        const key = String(params[0]);
        const value = String(params[1]);
        settingsMap.set(key, value);
        return { changes: 1, lastInsertRowId: 1 };
      }
      return { changes: 1, lastInsertRowId: 1 };
    },
    async getAllAsync<T>(sql: string): Promise<T[]> {
      if (sql.includes('FROM schema_migrations')) {
        return Array.from(appliedVersions.values()).sort((a, b) => a.version - b.version) as T[];
      }
      if (sql.includes('FROM settings')) {
        return Array.from(settingsMap.entries()).map(([key, value]) => ({ key, value })) as T[];
      }
      return [];
    },
    async getFirstAsync<T>(): Promise<T | null> {
      return null;
    },
    async withTransactionAsync(task: () => Promise<void>) {
      if (failNextTransaction) {
        failNextTransaction = false;
        throw new Error('simulated migration failure');
      }
      await task();
    },
  };

  return {
    db,
    executedSql,
    appliedVersions,
    settingsMap,
    triggerTransactionFailure: () => {
      failNextTransaction = true;
    },
  };
}

describe('database migrations & settings repository', () => {
  it('applies pending migrations in ascending order and is idempotent', async () => {
    const { db, appliedVersions } = createFakeExecutor();
    const order: number[] = [];
    const customMigrations: Migration[] = [
      { version: 2, name: 'second', up: async () => void order.push(2) },
      { version: 1, name: 'first', up: async () => void order.push(1) },
    ];

    const firstRun = await runMigrations(db, customMigrations);
    expect(firstRun.appliedVersions).toEqual([1, 2]);
    expect(firstRun.currentVersion).toBe(2);
    expect(order).toEqual([1, 2]);
    expect(appliedVersions.size).toBe(2);

    const secondRun = await runMigrations(db, customMigrations);
    expect(secondRun.appliedVersions).toEqual([]);
    expect(secondRun.currentVersion).toBe(2);
  });

  it('propagates transaction failures without recording the migration', async () => {
    const { db, appliedVersions, triggerTransactionFailure } = createFakeExecutor();
    triggerTransactionFailure();

    await expect(
      runMigrations(db, [{ version: 1, name: 'broken', up: async () => undefined }]),
    ).rejects.toThrow('simulated migration failure');
    expect(appliedVersions.size).toBe(0);
  });

  it('loads defaults and validates persisted settings safely', async () => {
    const { db, settingsMap } = createFakeExecutor();
    expect(await loadAppSettings(db)).toEqual(DEFAULT_APP_SETTINGS);

    await saveSetting(db, 'themeMode', 'dark');
    await saveSetting(db, 'lockEnabled', true);
    settingsMap.set('precisionDigits', '999');

    const loaded = await loadAppSettings(db);
    expect(loaded.themeMode).toBe('dark');
    expect(loaded.lockEnabled).toBe(true);
    expect(loaded.precisionDigits).toBe(DEFAULT_APP_SETTINGS.precisionDigits);
  });
});
