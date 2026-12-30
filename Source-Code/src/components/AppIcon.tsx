import { Ionicons } from '@expo/vector-icons';
import React from 'react';

import { useTheme, type ColorPalette, type IconSizeToken } from '@/theme';
import type { SafeIconName } from '@/utils';

export type IconTone =
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'inverse';

const ICON_TONE_MAP: Record<IconTone, keyof ColorPalette> = {
  primary: 'textPrimary',
  secondary: 'textSecondary',
  muted: 'textMuted',
  accent: 'accent',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  inverse: 'textInverse',
};

export interface AppIconProps {
  name: SafeIconName;
  size?: IconSizeToken | number;
  tone?: IconTone;
  color?: string;
}

export function AppIcon({ name, size = 'md', tone = 'primary', color }: AppIconProps) {
  const { theme } = useTheme();
  const resolvedSize = typeof size === 'number' ? size : theme.iconSizes[size];
  const resolvedColor = color ?? theme.colors[ICON_TONE_MAP[tone]];

  return <Ionicons name={name} size={resolvedSize} color={resolvedColor} />;
}
