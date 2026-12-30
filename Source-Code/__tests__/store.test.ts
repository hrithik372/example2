import type { LoggerService } from '@/services';
import { createAppStore, type AppStoreServices } from '@/store';
import { DEFAULT_APP_SETTINGS, err, ok } from '@/types';

function createSilentLogger(): LoggerService {
  return {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
}

function createMockServices(overrides: Partial<AppStoreServices> = {}): AppStoreServices {
  const logger = createSilentLogger();
  return {
    logger,
    workspace: {
      bootstrap: async () =>
        ok({
          settings: { ...DEFAULT_APP_SETTINGS, lockEnabled: true },
          categories: [
            {
              id: 'cat-general',
              name: 'General',
              color: '#0284C7',
              icon: 'calculator',
              isDefault: true,
              createdAt: '2026-01-01T00:00:00.000Z',
              updatedAt: '2026-01-01T00:00:00.000Z',
            },
          ],
          recordCount: 3,
        }),
    },
    settings: {
      load: async () => ok(DEFAULT_APP_SETTINGS),
      update: async (_key, value) => ok(value),
    },
    records: {
      listCategories: async () => ok([]),
      listActive: async () => ok([]),
      getById: async () => err({ code: 'NOT_FOUND', message: 'Not found' }),
      countActive: async () => ok(7),
      create: async () => err({ code: 'UNKNOWN_ERROR', message: 'Unused' }),
      softDelete: async () => ok(true),
      restore: async () => ok(true),
    },
    ...overrides,
  };
}

describe('createAppStore with injected services', () => {
  it('bootstraps workspace state and enables lock gate from settings', async () => {
    const store = createAppStore(createMockServices());

    await store.getState().bootstrap();

    const state = store.getState();
    expect(state.bootstrapStatus).toBe('ready');
    expect(state.categories).toHaveLength(1);
    expect(state.recordCount).toBe(3);
    expect(state.isLocked).toBe(true);
    expect(state.lastError).toBeNull();
  });

  it('captures bootstrap errors cleanly without throwing', async () => {
    const services = createMockServices({
      workspace: {
        bootstrap: async () => err({ code: 'DATABASE_ERROR', message: 'DB locked' }),
      },
    });
    const store = createAppStore(services);

    await store.getState().bootstrap();

    const state = store.getState();
    expect(state.bootstrapStatus).toBe('error');
    expect(state.bootstrapError).toBe('DB locked');
    expect(services.logger.error).toHaveBeenCalled();
  });

  it('updates settings, unlocks when lock disabled, and refreshes counts', async () => {
    const store = createAppStore(createMockServices());
    await store.getState().bootstrap();
    expect(store.getState().isLocked).toBe(true);

    const updated = await store.getState().updateSetting('lockEnabled', false);
    expect(updated).toEqual({ ok: true, value: false });
    expect(store.getState().isLocked).toBe(false);

    const refreshed = await store.getState().refreshCounts();
    expect(refreshed).toEqual({ ok: true, value: 7 });
    expect(store.getState().recordCount).toBe(7);
  });

  it('stores structured error when setting update fails', async () => {
    const store = createAppStore(
      createMockServices({
        settings: {
          load: async () => ok(DEFAULT_APP_SETTINGS),
          update: async () => err({ code: 'VALIDATION_ERROR', message: 'Bad value' }),
        },
      }),
    );

    const result = await store.getState().updateSetting('themeMode', 'dark');
    expect(result.ok).toBe(false);
    expect(store.getState().lastError).toEqual({
      code: 'VALIDATION_ERROR',
      message: 'Bad value',
    });
  });
});
