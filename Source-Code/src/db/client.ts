import * as SQLite from 'expo-sqlite';

import { APP_CONSTANTS } from '@/constants';

import { runMigrations } from './migrate';
import type { DatabaseExecutor } from './types';

export const DATABASE_NAME = APP_CONSTANTS.databaseName;

let databasePromise: Promise<DatabaseExecutor> | null = null;

function wrapSqliteDatabase(raw: SQLite.SQLiteDatabase): DatabaseExecutor {
  return {
    execAsync: (sql) => raw.execAsync(sql),
    runAsync: (sql, params = []) => raw.runAsync(sql, params),
    getAllAsync: (sql, params = []) => raw.getAllAsync(sql, params),
    getFirstAsync: (sql, params = []) => raw.getFirstAsync(sql, params),
    withTransactionAsync: (task) => raw.withTransactionAsync(task),
  };
}

export async function getDatabase(): Promise<DatabaseExecutor> {
  if (!databasePromise) {
    databasePromise = (async () => {
      const raw = await SQLite.openDatabaseAsync(DATABASE_NAME);
      const db = wrapSqliteDatabase(raw);
      await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
      await runMigrations(db);
      return db;
    })().catch((error: unknown) => {
      databasePromise = null;
      throw error;
    });
  }
  return databasePromise;
}

export function resetDatabaseInstance(): void {
  databasePromise = null;
}
