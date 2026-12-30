import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

export interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  const { theme } = useTheme();
  return (
    <View style={[styles.centered, { backgroundColor: theme.colors.background, gap: theme.spacing.md }]}>
      <ActivityIndicator size="large" color={theme.colors.accent} />
      <AppText variant="bodySmall" tone="secondary">
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
