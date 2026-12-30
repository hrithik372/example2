import React from 'react';
import { View, type ViewProps } from 'react-native';

import { useTheme } from '@/theme';

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'tinted';

export interface CardProps extends ViewProps {
  variant?: CardVariant;
  elevated?: boolean;
  padded?: boolean;
}

export function Card({
  variant,
  elevated = false,
  padded = true,
  style,
  children,
  ...rest
}: CardProps) {
  const { theme } = useTheme();
  const resolvedVariant: CardVariant = variant ?? (elevated ? 'elevated' : 'default');

  const variantStyle = {
    default: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderWidth: 1,
      shadow: theme.elevation.none,
    },
    elevated: {
      backgroundColor: theme.colors.surfaceElevated,
      borderColor: theme.colors.border,
      borderWidth: 1,
      shadow: theme.elevation.sm,
    },
    outlined: {
      backgroundColor: 'transparent',
      borderColor: theme.colors.borderStrong,
      borderWidth: 1,
      shadow: theme.elevation.none,
    },
    tinted: {
      backgroundColor: theme.colors.surfaceTint,
      borderColor: theme.colors.border,
      borderWidth: 1,
      shadow: theme.elevation.none,
    },
  }[resolvedVariant];

  return (
    <View
      style={[
        variantStyle.shadow,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
          borderWidth: variantStyle.borderWidth,
          borderRadius: theme.radii.lg,
          padding: padded ? theme.spacing.lg : 0,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
