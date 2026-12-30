import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';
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
}

export function ListRow({
  title,
  subtitle,
  iconName,
  iconColor,
  iconBackgroundColor,
  trailing,
  elevated = true,
}: ListRowProps) {
  const { theme } = useTheme();

  return (
    <Card elevated={elevated} style={[styles.row, { gap: theme.spacing.md }]}>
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
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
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
