import {
  countActiveRecords,
  createRecord,
  getDatabase,
  getRecordById,
  listActiveRecords,
  listCategories,
  restoreRecord,
  softDeleteRecord,
  type DatabaseExecutor,
} from '@/db';
import {
  err,
  ok,
  recordInputSchema,
  toAppError,
  type Category,
  type RecordInput,
  type Result,
  type SafeCalRecord,
} from '@/types';

export interface RecordsService {
  listCategories(): Promise<Result<Category[]>>;
  listActive(limit?: number): Promise<Result<SafeCalRecord[]>>;
  getById(id: string): Promise<Result<SafeCalRecord>>;
  countActive(): Promise<Result<number>>;
  create(input: RecordInput): Promise<Result<SafeCalRecord>>;
  softDelete(id: string): Promise<Result<boolean>>;
  restore(id: string): Promise<Result<boolean>>;
}

export function createRecordsService(
  resolveDb: () => Promise<DatabaseExecutor> = getDatabase,
): RecordsService {
  return {
    async listCategories() {
      try {
        const db = await resolveDb();
        return ok(await listCategories(db));
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to load categories.'));
      }
    },

    async listActive(limit) {
      try {
        const db = await resolveDb();
        return ok(await listActiveRecords(db, limit));
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to load saved records.'));
      }
    },

    async getById(id) {
      if (!id.trim()) {
        return err({ code: 'VALIDATION_ERROR', message: 'Record ID is required.' });
      }
      try {
        const db = await resolveDb();
        const record = await getRecordById(db, id);
        if (!record) {
          return err({ code: 'NOT_FOUND', message: 'Record not found.' });
        }
        return ok(record);
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to load record details.'));
      }
    },

    async countActive() {
      try {
        const db = await resolveDb();
        return ok(await countActiveRecords(db));
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to count saved records.'));
      }
    },

    async create(input) {
      const parsed = recordInputSchema.safeParse(input);
      if (!parsed.success) {
        return err({
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Invalid record data.',
          cause: parsed.error,
        });
      }
      try {
        const db = await resolveDb();
        return ok(await createRecord(db, parsed.data));
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to save record.'));
      }
    },

    async softDelete(id) {
      if (!id.trim()) {
        return err({ code: 'VALIDATION_ERROR', message: 'Record ID is required.' });
      }
      try {
        const db = await resolveDb();
        return ok(await softDeleteRecord(db, id));
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to delete record.'));
      }
    },

    async restore(id) {
      if (!id.trim()) {
        return err({ code: 'VALIDATION_ERROR', message: 'Record ID is required.' });
      }
      try {
        const db = await resolveDb();
        return ok(await restoreRecord(db, id));
      } catch (error) {
        return err(toAppError(error, 'DATABASE_ERROR', 'Failed to restore record.'));
      }
    },
  };
}

export const recordsService = createRecordsService();
