import React from 'react';
import { Text, type TextProps } from 'react-native';

import { useTheme, type ColorPalette, type typography } from '@/theme';

export type TextVariant = keyof typeof typography;
export type TextTone =
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'inverse';

const TONE_MAP: Record<TextTone, keyof ColorPalette> = {
  primary: 'textPrimary',
  secondary: 'textSecondary',
  muted: 'textMuted',
  accent: 'accent',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  inverse: 'textInverse',
};

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  tone?: TextTone;
}

export function AppText({ variant = 'body', tone = 'primary', style, ...rest }: AppTextProps) {
  const { theme } = useTheme();
  return (
    <Text
      style={[
        theme.typography[variant],
        { color: theme.colors[TONE_MAP[tone]] },
        style,
      ]}
      {...rest}
    />
  );
}
