import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';
import type { SafeIconName } from '@/utils';

import { AppIcon } from './AppIcon';
import { AppText } from './AppText';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger';

export interface StatusBannerProps {
  tone?: BannerTone;
  title: string;
  message?: string;
}

const TONE_ICON_MAP: Record<BannerTone, SafeIconName> = {
  info: 'information-circle-outline',
  success: 'checkmark-circle-outline',
  warning: 'alert-circle-outline',
  danger: 'close-circle-outline',
};

export function StatusBanner({ tone = 'info', title, message }: StatusBannerProps) {
  const { theme } = useTheme();

  const colors = {
    info: { bg: theme.colors.accentSoft, border: theme.colors.accent, text: 'accent' as const, icon: theme.colors.accent },
    success: { bg: theme.colors.successSoft, border: theme.colors.success, text: 'success' as const, icon: theme.colors.success },
    warning: { bg: theme.colors.warningSoft, border: theme.colors.warning, text: 'warning' as const, icon: theme.colors.warning },
    danger: { bg: theme.colors.dangerSoft, border: theme.colors.danger, text: 'danger' as const, icon: theme.colors.danger },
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
          gap: theme.spacing.sm,
        },
      ]}
    >
      <View style={styles.iconWrap}>
        <AppIcon name={TONE_ICON_MAP[tone]} size="md" color={colors.icon} />
      </View>
      <View style={styles.textWrap}>
        <AppText variant="subtitle" tone={colors.text}>
          {title}
        </AppText>
        {message ? (
          <AppText variant="bodySmall" tone="secondary">
            {message}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconWrap: {
    marginTop: 1,
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
});
