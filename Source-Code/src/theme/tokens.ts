import { Platform, type TextStyle, type ViewStyle } from 'react-native';

import { APP_CONSTANTS } from '@/constants';
import type { ResolvedScheme, ThemeMode } from '@/types';

export type { ResolvedScheme, ThemeMode };

export interface ColorPalette {
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  surfaceTint: string;
  border: string;
  borderStrong: string;
  divider: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  accent: string;
  accentPressed: string;
  accentSoft: string;
  accentText: string;
  focusRing: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  neutralSoft: string;
  overlay: string;
  shadowColor: string;
}

export const lightPalette: ColorPalette = {
  background: '#F4F7FB',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#EDF2F8',
  surfaceTint: '#F8FAFC',
  border: '#DCE5F0',
  borderStrong: '#B6C6DA',
  divider: '#E6EDF5',
  textPrimary: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',
  accent: '#0284C7',
  accentPressed: '#0369A1',
  accentSoft: '#E0F2FE',
  accentText: '#0369A1',
  focusRing: '#0EA5E9',
  success: '#059669',
  successSoft: '#D1FAE5',
  warning: '#B45309',
  warningSoft: '#FEF3C7',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
  neutralSoft: '#E2E8F0',
  overlay: 'rgba(15, 23, 42, 0.45)',
  shadowColor: '#0F172A',
};

export const darkPalette: ColorPalette = {
  background: '#0B1120',
  surface: '#111A2E',
  surfaceElevated: '#17233D',
  surfaceMuted: '#1E2C47',
  surfaceTint: '#141F36',
  border: '#253552',
  borderStrong: '#364C72',
  divider: '#1E2C47',
  textPrimary: '#F1F5F9',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  textInverse: '#0B1120',
  accent: '#38BDF8',
  accentPressed: '#0EA5E9',
  accentSoft: 'rgba(56, 189, 248, 0.16)',
  accentText: '#7DD3FC',
  focusRing: '#7DD3FC',
  success: '#34D399',
  successSoft: 'rgba(52, 211, 153, 0.16)',
  warning: '#FBBF24',
  warningSoft: 'rgba(251, 191, 36, 0.16)',
  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.16)',
  neutralSoft: 'rgba(148, 163, 184, 0.18)',
  overlay: 'rgba(2, 6, 23, 0.72)',
  shadowColor: '#000000',
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
} as const;

export const radii = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 9999,
} as const;

export const iconSizes = {
  xs: 14,
  sm: 18,
  md: 20,
  lg: 24,
  xl: 32,
  hero: 40,
} as const;

export type IconSizeToken = keyof typeof iconSizes;

export const layout = {
  compactBreakpoint: 380,
  tabletBreakpoint: 768,
  maxContentWidth: 760,
  compactHorizontalPadding: 12,
  regularHorizontalPadding: 16,
  wideHorizontalPadding: 24,
} as const;

export interface TypographyScale {
  display: TextStyle;
  title: TextStyle;
  heading: TextStyle;
  subtitle: TextStyle;
  body: TextStyle;
  bodySmall: TextStyle;
  label: TextStyle;
  caption: TextStyle;
  numeric: TextStyle;
  mono: TextStyle;
}

export const typography: TypographyScale = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: '700', letterSpacing: -0.6 },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700', letterSpacing: -0.3 },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '600', letterSpacing: -0.15 },
  subtitle: { fontSize: 15, lineHeight: 21, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  bodySmall: { fontSize: 13, lineHeight: 19, fontWeight: '400' },
  label: { fontSize: 11, lineHeight: 16, fontWeight: '700', letterSpacing: 0.6 },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
  numeric: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700',
    letterSpacing: -0.5,
    fontVariant: ['tabular-nums'],
  },
  mono: { fontSize: 13, lineHeight: 18, fontWeight: '500', fontVariant: ['tabular-nums'] },
};

export function createElevation(
  level: 'none' | 'sm' | 'md' | 'lg',
  shadowColor: string,
  scheme: ResolvedScheme,
): ViewStyle {
  if (level === 'none') {
    return {};
  }

  const opacityMultiplier = scheme === 'dark' ? 1.6 : 1;
  const presets: Record<'sm' | 'md' | 'lg', { offset: number; radius: number; opacity: number; elevation: number }> = {
    sm: { offset: 1, radius: 3, opacity: 0.06, elevation: 1 },
    md: { offset: 3, radius: 8, opacity: 0.08, elevation: 3 },
    lg: { offset: 6, radius: 16, opacity: 0.12, elevation: 6 },
  };

  const preset = presets[level];
  if (Platform.OS === 'android') {
    return { elevation: preset.elevation, shadowColor };
  }

  return {
    shadowColor,
    shadowOffset: { width: 0, height: preset.offset },
    shadowOpacity: Math.min(preset.opacity * opacityMultiplier, 0.35),
    shadowRadius: preset.radius,
  };
}

export const touchTargetMinHeight = APP_CONSTANTS.minTouchTargetHeight;

export interface ThemeElevation {
  none: ViewStyle;
  sm: ViewStyle;
  md: ViewStyle;
  lg: ViewStyle;
}

export interface Theme {
  scheme: ResolvedScheme;
  colors: ColorPalette;
  spacing: typeof spacing;
  radii: typeof radii;
  iconSizes: typeof iconSizes;
  layout: typeof layout;
  typography: typeof typography;
  elevation: ThemeElevation;
}

export function buildTheme(scheme: ResolvedScheme): Theme {
  const colors = scheme === 'dark' ? darkPalette : lightPalette;
  return {
    scheme,
    colors,
    spacing,
    radii,
    iconSizes,
    layout,
    typography,
    elevation: {
      none: createElevation('none', colors.shadowColor, scheme),
      sm: createElevation('sm', colors.shadowColor, scheme),
      md: createElevation('md', colors.shadowColor, scheme),
      lg: createElevation('lg', colors.shadowColor, scheme),
    },
  };
}
