import {
  autoLockTimeoutSchema,
  categorySchema,
  recordInputSchema,
  themeModeSchema,
} from '@/types';

describe('domain validation schemas', () => {
  it('validates and defaults record input cleanly', () => {
    const parsed = recordInputSchema.parse({
      title: '  Monthly Tax  ',
      expression: '1200 * 0.18',
      resultValue: '216',
      categoryId: 'cat-finance',
    });

    expect(parsed.title).toBe('Monthly Tax');
    expect(parsed.notes).toBe('');
    expect(parsed.isPinned).toBe(false);
  });

  it('rejects empty expressions or invalid category hex colors', () => {
    expect(
      recordInputSchema.safeParse({
        title: 'Invalid',
        expression: '   ',
        resultValue: '0',
        categoryId: null,
      }).success,
    ).toBe(false);

    expect(
      categorySchema.safeParse({
        id: 'cat-1',
        name: 'Bad Color',
        color: 'blue',
        icon: 'calculator',
        isDefault: false,
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      }).success,
    ).toBe(false);
  });

  it('accepts valid theme modes and auto-lock timeouts', () => {
    expect(themeModeSchema.safeParse('dark').success).toBe(true);
    expect(themeModeSchema.safeParse('sepia').success).toBe(false);
    expect(autoLockTimeoutSchema.safeParse('5m').success).toBe(true);
    expect(autoLockTimeoutSchema.safeParse('2h').success).toBe(false);
  });
});
