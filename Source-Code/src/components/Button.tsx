import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
  type ViewStyle,
} from 'react-native';

import { touchTargetMinHeight, useTheme } from '@/theme';
import type { SafeIconName } from '@/utils';

import { AppIcon } from './AppIcon';
import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: SafeIconName;
  rightIcon?: SafeIconName;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  accessibilityLabel,
  ...rest
}: ButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;

  const sizeStyles = {
    sm: {
      minHeight: 40,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      iconSize: 'xs' as const,
      textVariant: 'bodySmall' as const,
    },
    md: {
      minHeight: touchTargetMinHeight,
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      iconSize: 'sm' as const,
      textVariant: 'subtitle' as const,
    },
    lg: {
      minHeight: 54,
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.md,
      iconSize: 'md' as const,
      textVariant: 'subtitle' as const,
    },
  }[size];

  const paletteForVariant = (pressed: boolean) => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: pressed ? theme.colors.surfaceMuted : theme.colors.surfaceElevated,
          borderColor: theme.colors.borderStrong,
          borderWidth: 1,
          textColor: theme.colors.textPrimary,
          shadow: theme.elevation.none,
        };
      case 'ghost':
        return {
          backgroundColor: pressed ? theme.colors.accentSoft : 'transparent',
          borderColor: 'transparent',
          borderWidth: 0,
          textColor: theme.colors.accent,
          shadow: theme.elevation.none,
        };
      case 'danger':
        return {
          backgroundColor: pressed ? theme.colors.danger : theme.colors.dangerSoft,
          borderColor: theme.colors.danger,
          borderWidth: 1,
          textColor: pressed ? theme.colors.textInverse : theme.colors.danger,
          shadow: theme.elevation.none,
        };
      case 'primary':
      default:
        return {
          backgroundColor: pressed ? theme.colors.accentPressed : theme.colors.accent,
          borderColor: 'transparent',
          borderWidth: 0,
          textColor: theme.colors.textInverse,
          shadow: pressed ? theme.elevation.none : theme.elevation.sm,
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
          colors.shadow,
          {
            backgroundColor: colors.backgroundColor,
            borderColor: colors.borderColor,
            borderWidth: colors.borderWidth,
            borderRadius: theme.radii.md,
            minHeight: sizeStyles.minHeight,
            paddingHorizontal: sizeStyles.paddingHorizontal,
            paddingVertical: sizeStyles.paddingVertical,
            gap: theme.spacing.sm,
            width: fullWidth ? '100%' : undefined,
            opacity: isDisabled ? 0.55 : 1,
          },
          style,
        ];
      }}
      {...rest}
    >
      {({ pressed }) => {
        const colors = paletteForVariant(pressed && !isDisabled);
        if (loading) {
          return <ActivityIndicator color={colors.textColor} size="small" />;
        }
        return (
          <>
            {leftIcon ? <AppIcon name={leftIcon} size={sizeStyles.iconSize} color={colors.textColor} /> : null}
            <AppText
              variant={sizeStyles.textVariant}
              numberOfLines={1}
              style={{ color: colors.textColor, fontWeight: '600' }}
            >
              {label}
            </AppText>
            {rightIcon ? <AppIcon name={rightIcon} size={sizeStyles.iconSize} color={colors.textColor} /> : null}
          </>
        );
      }}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
});
