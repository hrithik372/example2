import type { DatabaseExecutor, SqlValue } from '@/db/types';
import {
  createLockService,
  createRecordsService,
  createSettingsService,
  redactMetadata,
} from '@/services';
import { generateId, resolveCategoryIcon, resolveColorValue } from '@/utils';

function createMemoryExecutor() {
  const settings = new Map<string, string>();
  const records = new Map<string, { id: string; deleted_at: string | null }>();

  const db: DatabaseExecutor = {
    async execAsync() {
      return undefined;
    },
    async runAsync(sql: string, params: SqlValue[] = []) {
      if (sql.includes('INSERT INTO settings')) {
        settings.set(String(params[0]), String(params[1]));
        return { changes: 1, lastInsertRowId: 1 };
      }
      if (sql.includes('INSERT INTO records')) {
        records.set(String(params[0]), { id: String(params[0]), deleted_at: null });
        return { changes: 1, lastInsertRowId: records.size };
      }
      if (sql.includes('UPDATE records SET deleted_at = ?')) {
        const id = String(params[2]);
        const row = records.get(id);
        if (!row || row.deleted_at !== null) {
          return { changes: 0, lastInsertRowId: 0 };
        }
        row.deleted_at = String(params[0]);
        return { changes: 1, lastInsertRowId: 0 };
      }
      if (sql.includes('UPDATE records SET deleted_at = NULL')) {
        const id = String(params[1]);
        const row = records.get(id);
        if (!row || row.deleted_at === null) {
          return { changes: 0, lastInsertRowId: 0 };
        }
        row.deleted_at = null;
        return { changes: 1, lastInsertRowId: 0 };
      }
      return { changes: 0, lastInsertRowId: 0 };
    },
    async getAllAsync<T>(sql: string): Promise<T[]> {
      if (sql.includes('FROM settings')) {
        return Array.from(settings.entries()).map(([key, value]) => ({ key, value })) as T[];
      }
      return [];
    },
    async getFirstAsync<T>(): Promise<T | null> {
      return null;
    },
    async withTransactionAsync(task: () => Promise<void>) {
      await task();
    },
  };

  return db;
}

describe('modular services', () => {
  it('redacts sensitive metadata fields safely', () => {
    const safe = redactMetadata({
      pin: '1234',
      expression: '500 * 12',
      code: 'OK',
      err: new Error('boom'),
    });

    expect(safe?.pin).toBe('[REDACTED]');
    expect(safe?.expression).toBe('[REDACTED]');
    expect(safe?.code).toBe('OK');
    expect(safe?.err).toEqual({ name: 'Error', message: 'boom' });
  });

  it('validates settings updates before touching storage', async () => {
    const db = createMemoryExecutor();
    const service = createSettingsService(async () => db);

    const invalid = await service.update('precisionDigits', 99);
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) {
      expect(invalid.error.code).toBe('VALIDATION_ERROR');
    }

    const valid = await service.update('themeMode', 'dark');
    expect(valid).toEqual({ ok: true, value: 'dark' });

    const loaded = await service.load();
    expect(loaded.ok).toBe(true);
    if (loaded.ok) {
      expect(loaded.value.themeMode).toBe('dark');
    }
  });

  it('validates records, supports soft delete and restore', async () => {
    const db = createMemoryExecutor();
    const service = createRecordsService(async () => db);

    const bad = await service.create({
      title: '   ',
      expression: '1+1',
      resultValue: '2',
      categoryId: null,
      notes: '',
      isPinned: false,
    });
    expect(bad.ok).toBe(false);

    const created = await service.create({
      title: 'Quick Total',
      expression: '20 + 22',
      resultValue: '42',
      categoryId: 'cat-general',
      notes: '',
      isPinned: false,
    });
    expect(created.ok).toBe(true);
    if (!created.ok) {
      return;
    }

    const deleted = await service.softDelete(created.value.id);
    expect(deleted).toEqual({ ok: true, value: true });

    const restored = await service.restore(created.value.id);
    expect(restored).toEqual({ ok: true, value: true });

    const missing = await service.getById('does-not-exist');
    expect(missing.ok).toBe(false);
    if (!missing.ok) {
      expect(missing.error.code).toBe('NOT_FOUND');
    }
  });

  it('handles biometric capability checks and errors gracefully', async () => {
    const working = createLockService({
      hasHardwareAsync: async () => true,
      isEnrolledAsync: async () => false,
    });
    expect(await working.getBiometricCapabilities()).toEqual({
      ok: true,
      value: { hasHardware: true, isEnrolled: false },
    });

    const failing = createLockService({
      hasHardwareAsync: async () => {
        throw new Error('sensor unavailable');
      },
      isEnrolledAsync: async () => false,
    });
    const result = await failing.getBiometricCapabilities();
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.code).toBe('SECURITY_ERROR');
    }
  });

  it('resolves safe icon names, colors, and unique ids', () => {
    expect(resolveCategoryIcon('wallet')).toBe('wallet');
    expect(resolveCategoryIcon('invalid-icon-name')).toBe('folder-outline');
    expect(resolveColorValue('#123456', '#000000')).toBe('#123456');
    expect(resolveColorValue(null, '#000000')).toBe('#000000');
    expect(generateId('rec')).not.toBe(generateId('rec'));
  });
});
