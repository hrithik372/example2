import { buildTheme, darkPalette, lightPalette, touchTargetMinHeight } from '@/theme';

describe('theme tokens', () => {
  it('builds distinct light and dark themes', () => {
    const light = buildTheme('light');
    const dark = buildTheme('dark');

    expect(light.scheme).toBe('light');
    expect(light.colors).toEqual(lightPalette);
    expect(dark.scheme).toBe('dark');
    expect(dark.colors).toEqual(darkPalette);
    expect(light.colors.background).not.toBe(dark.colors.background);
  });

  it('enforces accessible minimum touch target height', () => {
    expect(touchTargetMinHeight).toBeGreaterThanOrEqual(44);
  });
});
