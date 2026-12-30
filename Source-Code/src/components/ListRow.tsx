import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { touchTargetMinHeight, useTheme } from '@/theme';
import type { SafeIconName } from '@/utils';

import { AppText } from './AppText';
import { Card } from './Card';
import { IconBadge } from './IconBadge';

export interface ListRowProps {
  title: string;
  subtitle?: string;
  iconName?: SafeIconName;
  iconColor?: string;
  iconBackgroundColor?: string;
  trailing?: React.ReactNode;
  elevated?: boolean;
  onPress?: () => void;
  showChevron?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export function ListRow({
  title,
  subtitle,
  iconName,
  iconColor,
  iconBackgroundColor,
  trailing,
  elevated = true,
  onPress,
  showChevron = false,
  accessibilityLabel,
  accessibilityHint,
}: ListRowProps) {
  const { theme } = useTheme();

  const content = (
    <>
      {iconName ? (
        <IconBadge
          name={iconName}
          color={iconColor}
          backgroundColor={iconBackgroundColor}
        />
      ) : null}
      <View style={styles.textWrap}>
        <AppText variant="subtitle">{title}</AppText>
        {subtitle ? (
          <AppText variant="caption" tone="muted">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
      {showChevron ? (
        <Ionicons name="chevron-forward" size={18} color={theme.colors.textMuted} />
      ) : null}
    </>
  );

  if (!onPress) {
    return (
      <Card elevated={elevated} style={[styles.row, { gap: theme.spacing.md }]}>
        {content}
      </Card>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        styles.interactive,
        {
          gap: theme.spacing.md,
          padding: theme.spacing.lg,
          borderRadius: theme.radii.lg,
          borderWidth: 1,
          borderColor: theme.colors.border,
          backgroundColor: pressed
            ? theme.colors.surfaceMuted
            : elevated
              ? theme.colors.surfaceElevated
              : theme.colors.surface,
        },
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: touchTargetMinHeight,
  },
  interactive: {
    width: '100%',
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  trailing: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
