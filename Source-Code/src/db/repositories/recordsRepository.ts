import { APP_CONSTANTS } from '@/constants';
import type { RecordInput, SafeCalRecord } from '@/types';
import { generateId } from '@/utils';

import type { DatabaseExecutor } from '../types';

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

function mapRecordRow(row: RecordRow): SafeCalRecord {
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

export async function listActiveRecords(
  db: DatabaseExecutor,
  limit: number = APP_CONSTANTS.defaultRecordListLimit,
): Promise<SafeCalRecord[]> {
  const rows = await db.getAllAsync<RecordRow>(
    `SELECT * FROM records
     WHERE deleted_at IS NULL
     ORDER BY is_pinned DESC, updated_at DESC
     LIMIT ?`,
    [limit],
  );
  return rows.map(mapRecordRow);
}

export async function getRecordById(
  db: DatabaseExecutor,
  id: string,
): Promise<SafeCalRecord | null> {
  const row = await db.getFirstAsync<RecordRow>(
    'SELECT * FROM records WHERE id = ? AND deleted_at IS NULL',
    [id],
  );
  return row ? mapRecordRow(row) : null;
}

export async function countActiveRecords(db: DatabaseExecutor): Promise<number> {
  const row = await db.getFirstAsync<{ total: number }>(
    'SELECT COUNT(*) AS total FROM records WHERE deleted_at IS NULL',
  );
  return row?.total ?? 0;
}

export async function createRecord(
  db: DatabaseExecutor,
  input: RecordInput,
): Promise<SafeCalRecord> {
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

export async function softDeleteRecord(db: DatabaseExecutor, id: string): Promise<boolean> {
  const now = new Date().toISOString();
  const result = await db.runAsync(
    'UPDATE records SET deleted_at = ?, updated_at = ? WHERE id = ? AND deleted_at IS NULL',
    [now, now, id],
  );
  return result.changes > 0;
}

export async function restoreRecord(db: DatabaseExecutor, id: string): Promise<boolean> {
  const now = new Date().toISOString();
  const result = await db.runAsync(
    'UPDATE records SET deleted_at = NULL, updated_at = ? WHERE id = ? AND deleted_at IS NOT NULL',
    [now, id],
  );
  return result.changes > 0;
}
