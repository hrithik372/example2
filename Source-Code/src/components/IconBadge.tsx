import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';
import type { SafeIconName } from '@/utils';

export interface IconBadgeProps {
  name: SafeIconName;
  color?: string;
  backgroundColor?: string;
  size?: number;
  containerSize?: number;
  circular?: boolean;
}

export function IconBadge({
  name,
  color,
  backgroundColor,
  size = 20,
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
      <Ionicons name={name} size={size} color={color ?? theme.colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
