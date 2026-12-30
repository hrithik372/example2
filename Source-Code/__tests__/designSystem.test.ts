import { getResponsiveMetrics } from '@/hooks';
import { buildTheme, iconSizes, layout, typography } from '@/theme';

describe('design system & responsive metrics', () => {
  it('classifies compact, regular, and tablet viewports correctly', () => {
    const compact = getResponsiveMetrics(320, 640);
    expect(compact.sizeClass).toBe('compact');
    expect(compact.isCompact).toBe(true);
    expect(compact.metricColumns).toBe(1);
    expect(compact.gridColumns).toBe(1);
    expect(compact.horizontalPadding).toBe(layout.compactHorizontalPadding);

    const regular = getResponsiveMetrics(390, 844);
    expect(regular.sizeClass).toBe('regular');
    expect(regular.isRegular).toBe(true);
    expect(regular.metricColumns).toBe(2);
    expect(regular.gridColumns).toBe(1);
    expect(regular.horizontalPadding).toBe(layout.regularHorizontalPadding);

    const tablet = getResponsiveMetrics(820, 1180);
    expect(tablet.sizeClass).toBe('tablet');
    expect(tablet.isTablet).toBe(true);
    expect(tablet.metricColumns).toBe(2);
    expect(tablet.gridColumns).toBe(2);
    expect(tablet.horizontalPadding).toBe(layout.wideHorizontalPadding);
    expect(tablet.contentMaxWidth).toBe(layout.maxContentWidth);
  });

  it('provides strictly ordered icon sizes and tabular numeric typography', () => {
    expect(iconSizes.xs).toBeLessThan(iconSizes.sm);
    expect(iconSizes.sm).toBeLessThan(iconSizes.md);
    expect(iconSizes.md).toBeLessThan(iconSizes.lg);
    expect(iconSizes.lg).toBeLessThan(iconSizes.xl);
    expect(iconSizes.xl).toBeLessThan(iconSizes.hero);

    expect(typography.numeric.fontVariant).toContain('tabular-nums');
    expect(typography.mono.fontVariant).toContain('tabular-nums');
  });

  it('includes complete semantic palettes and elevation tokens for light and dark themes', () => {
    const light = buildTheme('light');
    const dark = buildTheme('dark');

    expect(light.colors.focusRing).toBeTruthy();
    expect(dark.colors.focusRing).toBeTruthy();
    expect(light.colors.divider).toBeTruthy();
    expect(dark.colors.divider).toBeTruthy();
    expect(light.elevation.none).toEqual({});
    expect(Object.keys(light.elevation.sm).length).toBeGreaterThan(0);
    expect(Object.keys(dark.elevation.md).length).toBeGreaterThan(0);
  });
});
