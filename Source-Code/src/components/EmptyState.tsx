import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { Button } from './Button';

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, actionLabel, onAction, icon }: EmptyStateProps) {
  const { theme } = useTheme();
  return (
    <View style={[styles.container, { padding: theme.spacing.xxl, gap: theme.spacing.md }]}>
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <AppText variant="heading" style={styles.centered}>
        {title}
      </AppText>
      <AppText variant="body" tone="secondary" style={styles.centered}>
        {description}
      </AppText>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} style={{ marginTop: theme.spacing.sm }} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    marginBottom: 4,
  },
  centered: {
    textAlign: 'center',
  },
});
