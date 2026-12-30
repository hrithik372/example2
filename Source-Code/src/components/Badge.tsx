import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';
import type { SafeIconName } from '@/utils';

import { AppIcon } from './AppIcon';
import { AppText } from './AppText';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  icon?: SafeIconName;
}

export function Badge({ label, tone = 'neutral', icon }: BadgeProps) {
  const { theme } = useTheme();

  const colors = {
    neutral: { bg: theme.colors.neutralSoft, text: 'secondary' as const, icon: theme.colors.textSecondary },
    accent: { bg: theme.colors.accentSoft, text: 'accent' as const, icon: theme.colors.accent },
    success: { bg: theme.colors.successSoft, text: 'success' as const, icon: theme.colors.success },
    warning: { bg: theme.colors.warningSoft, text: 'warning' as const, icon: theme.colors.warning },
    danger: { bg: theme.colors.dangerSoft, text: 'danger' as const, icon: theme.colors.danger },
  }[tone];

  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: colors.bg,
          borderRadius: theme.radii.pill,
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
          gap: theme.spacing.xs,
        },
      ]}
    >
      {icon ? <AppIcon name={icon} size="xs" color={colors.icon} /> : null}
      <AppText variant="label" tone={colors.text}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
