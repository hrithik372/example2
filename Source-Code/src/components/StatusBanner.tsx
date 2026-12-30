import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger';

export interface StatusBannerProps {
  tone?: BannerTone;
  title: string;
  message?: string;
}

export function StatusBanner({ tone = 'info', title, message }: StatusBannerProps) {
  const { theme } = useTheme();

  const colors = {
    info: { bg: theme.colors.accentSoft, border: theme.colors.accent, text: 'accent' as const },
    success: { bg: theme.colors.successSoft, border: theme.colors.success, text: 'success' as const },
    warning: { bg: theme.colors.warningSoft, border: theme.colors.warning, text: 'warning' as const },
    danger: { bg: theme.colors.dangerSoft, border: theme.colors.danger, text: 'danger' as const },
  }[tone];

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.container,
        {
          backgroundColor: colors.bg,
          borderColor: colors.border,
          borderRadius: theme.radii.md,
          padding: theme.spacing.md,
          gap: theme.spacing.xxs,
        },
      ]}
    >
      <AppText variant="subtitle" tone={colors.text}>
        {title}
      </AppText>
      {message ? (
        <AppText variant="bodySmall" tone="secondary">
          {message}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
  },
});
