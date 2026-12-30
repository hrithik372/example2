import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';
import type { SafeIconName } from '@/utils';

import { AppIcon } from './AppIcon';
import { AppText } from './AppText';
import { Card } from './Card';

export interface MetricCardProps {
  label: string;
  value: string | number;
  caption?: string;
  icon?: SafeIconName;
  iconColor?: string;
}

export function MetricCard({ label, value, caption, icon, iconColor }: MetricCardProps) {
  const { theme } = useTheme();

  return (
    <Card elevated style={[styles.card, { gap: theme.spacing.xs }]}>
      <View style={styles.headerRow}>
        <AppText variant="label" tone="muted" style={styles.label}>
          {label.toUpperCase()}
        </AppText>
        {icon ? <AppIcon name={icon} size="sm" color={iconColor ?? theme.colors.accent} /> : null}
      </View>
      <AppText variant="numeric">{value}</AppText>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  label: {
    flex: 1,
  },
});
