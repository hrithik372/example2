import React from 'react';
import { StyleSheet } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { Card } from './Card';

export interface MetricCardProps {
  label: string;
  value: string | number;
  caption?: string;
}

export function MetricCard({ label, value, caption }: MetricCardProps) {
  const { theme } = useTheme();

  return (
    <Card elevated style={[styles.card, { gap: theme.spacing.xs }]}>
      <AppText variant="label" tone="muted">
        {label.toUpperCase()}
      </AppText>
      <AppText variant="display">{value}</AppText>
      {caption ? (
        <AppText variant="caption" tone="secondary">
          {caption}
        </AppText>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
});
