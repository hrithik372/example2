import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
  type ViewStyle,
} from 'react-native';

import { touchTargetMinHeight, useTheme } from '@/theme';

import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  loading?: boolean;
  style?: ViewStyle;
}

export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  accessibilityLabel,
  ...rest
}: ButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;

  const paletteForVariant = (pressed: boolean) => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: pressed ? theme.colors.surfaceMuted : theme.colors.surfaceElevated,
          borderColor: theme.colors.borderStrong,
          borderWidth: 1,
          textColor: theme.colors.textPrimary,
        };
      case 'ghost':
        return {
          backgroundColor: pressed ? theme.colors.accentSoft : 'transparent',
          borderColor: 'transparent',
          borderWidth: 0,
          textColor: theme.colors.accent,
        };
      case 'danger':
        return {
          backgroundColor: pressed ? theme.colors.danger : theme.colors.dangerSoft,
          borderColor: theme.colors.danger,
          borderWidth: 1,
          textColor: pressed ? theme.colors.textInverse : theme.colors.danger,
        };
      case 'primary':
      default:
        return {
          backgroundColor: pressed ? theme.colors.accentPressed : theme.colors.accent,
          borderColor: 'transparent',
          borderWidth: 0,
          textColor: theme.colors.textInverse,
        };
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => {
        const colors = paletteForVariant(pressed && !isDisabled);
        return [
          styles.base,
          {
            backgroundColor: colors.backgroundColor,
            borderColor: colors.borderColor,
            borderWidth: colors.borderWidth,
            borderRadius: theme.radii.md,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.md,
            opacity: isDisabled ? 0.55 : 1,
          },
          style,
        ];
      }}
      {...rest}
    >
      {({ pressed }) => {
        const colors = paletteForVariant(pressed && !isDisabled);
        return loading ? (
          <ActivityIndicator color={colors.textColor} size="small" />
        ) : (
          <AppText variant="subtitle" style={{ color: colors.textColor }}>
            {label}
          </AppText>
        );
      }}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: touchTargetMinHeight,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
});
