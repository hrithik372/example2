export { DATABASE_NAME, getDatabase, resetDatabaseInstance } from './client';
export { runMigrations } from './migrate';
export type { MigrationSummary } from './migrate';
export { migrations } from './migrations';
export {
  countActiveRecords,
  countCategories,
  createRecord,
  getRecordById,
  listActiveRecords,
  listCategories,
  loadAppSettings,
  restoreRecord,
  saveSetting,
  softDeleteRecord,
} from './repositories';
export type { DatabaseExecutor, Migration, RunResult, SqlValue } from './types';
