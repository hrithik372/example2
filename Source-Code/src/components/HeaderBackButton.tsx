import { Ionicons } from '@expo/vector-icons';
import type { Href } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { ROUTES } from '@/constants';
import { touchTargetMinHeight, useTheme } from '@/theme';
import { safeGoBack } from '@/utils';

export interface HeaderBackButtonProps {
  fallbackHref?: Href;
  label?: string;
}

export function HeaderBackButton({
  fallbackHref = ROUTES.tabs,
  label = 'Go back',
}: HeaderBackButtonProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={() => safeGoBack(fallbackHref)}
      style={({ pressed }) => [styles.button, { opacity: pressed ? 0.6 : 1 }]}
    >
      <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: touchTargetMinHeight,
    minHeight: touchTargetMinHeight,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
});
