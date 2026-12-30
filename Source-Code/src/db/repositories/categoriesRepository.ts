import type { Category } from '@/types';

import type { DatabaseExecutor } from '../types';

interface CategoryRow {
  id: string;
  name: string;
  color: string;
  icon: string;
  is_default: number;
  created_at: string;
  updated_at: string;
}

function mapCategoryRow(row: CategoryRow): Category {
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

export async function listCategories(db: DatabaseExecutor): Promise<Category[]> {
  const rows = await db.getAllAsync<CategoryRow>(
    'SELECT * FROM categories ORDER BY is_default DESC, name ASC',
  );
  return rows.map(mapCategoryRow);
}

export async function countCategories(db: DatabaseExecutor): Promise<number> {
  const row = await db.getFirstAsync<{ total: number }>(
    'SELECT COUNT(*) AS total FROM categories',
  );
  return row?.total ?? 0;
}
