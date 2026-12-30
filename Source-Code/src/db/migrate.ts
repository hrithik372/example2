import { migrations as defaultMigrations } from './migrations';
import type { DatabaseExecutor, Migration } from './types';

export interface MigrationSummary {
  appliedVersions: number[];
  currentVersion: number;
}

export async function runMigrations(
  db: DatabaseExecutor,
  migrationList: Migration[] = defaultMigrations,
): Promise<MigrationSummary> {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL
    );
  `);

  const existing = await db.getAllAsync<{ version: number }>(
    'SELECT version FROM schema_migrations ORDER BY version ASC',
  );
  const appliedSet = new Set(existing.map((row) => row.version));

  const sorted = [...migrationList].sort((a, b) => a.version - b.version);
  const appliedVersions: number[] = [];

  for (const migration of sorted) {
    if (appliedSet.has(migration.version)) {
      continue;
    }

    await db.withTransactionAsync(async () => {
      await migration.up(db);
      await db.runAsync(
        'INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)',
        [migration.version, migration.name, new Date().toISOString()],
      );
    });

    appliedVersions.push(migration.version);
    appliedSet.add(migration.version);
  }

  const currentVersion = sorted.length > 0 ? Math.max(...appliedSet) : 0;
  return { appliedVersions, currentVersion };
}
