import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

import { layout, spacing } from '@/theme';

export type ScreenSizeClass = 'compact' | 'regular' | 'tablet';

export interface ResponsiveMetrics {
  width: number;
  height: number;
  sizeClass: ScreenSizeClass;
  isCompact: boolean;
  isRegular: boolean;
  isTablet: boolean;
  horizontalPadding: number;
  sectionGap: number;
  contentMaxWidth: number;
  metricColumns: number;
  gridColumns: number;
}

export function getResponsiveMetrics(width: number, height: number): ResponsiveMetrics {
  const isCompact = width < layout.compactBreakpoint;
  const isTablet = width >= layout.tabletBreakpoint;
  const isRegular = !isCompact && !isTablet;
  const sizeClass: ScreenSizeClass = isTablet ? 'tablet' : isCompact ? 'compact' : 'regular';

  return {
    width,
    height,
    sizeClass,
    isCompact,
    isRegular,
    isTablet,
    horizontalPadding: isTablet
      ? layout.wideHorizontalPadding
      : isCompact
        ? layout.compactHorizontalPadding
        : layout.regularHorizontalPadding,
    sectionGap: isTablet ? spacing.xl : isCompact ? spacing.md : spacing.lg,
    contentMaxWidth: layout.maxContentWidth,
    metricColumns: isCompact ? 1 : 2,
    gridColumns: isTablet ? 2 : 1,
  };
}

export function useResponsive(): ResponsiveMetrics {
  const { width, height } = useWindowDimensions();
  return useMemo(() => getResponsiveMetrics(width, height), [width, height]);
}
