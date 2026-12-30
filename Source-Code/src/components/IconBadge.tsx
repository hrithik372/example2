import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme, type IconSizeToken } from '@/theme';
import type { SafeIconName } from '@/utils';

import { AppIcon } from './AppIcon';

export interface IconBadgeProps {
  name: SafeIconName;
  color?: string;
  backgroundColor?: string;
  size?: IconSizeToken | number;
  containerSize?: number;
  circular?: boolean;
}

export function IconBadge({
  name,
  color,
  backgroundColor,
  size = 'md',
  containerSize = 40,
  circular = false,
}: IconBadgeProps) {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.container,
        {
          width: containerSize,
          height: containerSize,
          borderRadius: circular ? containerSize / 2 : theme.radii.md,
          backgroundColor: backgroundColor ?? theme.colors.surfaceMuted,
        },
      ]}
    >
      <AppIcon name={name} size={size} color={color ?? theme.colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
