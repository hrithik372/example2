import type { Migration } from './types';

export const migrations: Migration[] = [
  {
    version: 1,
    name: 'initial_schema',
    async up(db) {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS categories (
          id TEXT PRIMARY KEY NOT NULL,
          name TEXT NOT NULL,
          color TEXT NOT NULL,
          icon TEXT NOT NULL,
          is_default INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS records (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          expression TEXT NOT NULL,
          result_value TEXT NOT NULL,
          category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
          notes TEXT NOT NULL DEFAULT '',
          is_pinned INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL,
          deleted_at TEXT
        );

        CREATE INDEX IF NOT EXISTS idx_records_updated_at
          ON records(updated_at DESC);
        CREATE INDEX IF NOT EXISTS idx_records_category_id
          ON records(category_id);
        CREATE INDEX IF NOT EXISTS idx_records_deleted_at
          ON records(deleted_at);

        CREATE TABLE IF NOT EXISTS presets (
          id TEXT PRIMARY KEY NOT NULL,
          name TEXT NOT NULL,
          expression_template TEXT NOT NULL,
          category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS settings (
          key TEXT PRIMARY KEY NOT NULL,
          value TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS audit_log (
          id TEXT PRIMARY KEY NOT NULL,
          action TEXT NOT NULL,
          entity_type TEXT NOT NULL,
          entity_id TEXT,
          summary TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_audit_log_created_at
          ON audit_log(created_at DESC);
      `);
    },
  },
  {
    version: 2,
    name: 'seed_default_categories',
    async up(db) {
      const now = new Date().toISOString();
      const defaults: [string, string, string, string][] = [
        ['cat-general', 'General', '#0284C7', 'calculator'],
        ['cat-finance', 'Finance', '#059669', 'wallet'],
        ['cat-unit', 'Unit & Metric', '#7C3AED', 'swap-horizontal'],
        ['cat-private', 'Private Vault', '#D97706', 'lock-closed'],
      ];

      for (const [id, name, color, icon] of defaults) {
        await db.runAsync(
          `INSERT OR IGNORE INTO categories (id, name, color, icon, is_default, created_at, updated_at)
           VALUES (?, ?, ?, ?, 1, ?, ?)`,
          [id, name, color, icon, now, now],
        );
      }
    },
  },
];
