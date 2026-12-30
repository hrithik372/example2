import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  Badge,
  Button,
  Card,
  Divider,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { ROUTES } from '@/constants';
import { useTheme } from '@/theme';
import { safeGoBack } from '@/utils';

const STACK_BADGES = ['Expo SDK 58', 'TypeScript Strict', 'Expo Router', 'SQLite WAL', 'Zustand', 'Zod'];

export function WorkspaceInfoPanel() {
  const { theme } = useTheme();

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <Card elevated style={{ gap: theme.spacing.lg }}>
        <SectionHeader
          title="SafeCal Architecture"
          subtitle="All application code, configs, tests, and local database assets live strictly inside Source-Code."
        />
        <View style={styles.badgeWrap}>
          {STACK_BADGES.map((item) => (
            <Badge key={item} label={item} tone="accent" />
          ))}
        </View>
        <Divider />
        <AppText variant="bodySmall" tone="secondary">
          Layered flow: Expo Router screens → Feature slices → Zustand store → Injectable services →
          SQLite repositories.
        </AppText>
        <Button label="Close" variant="primary" onPress={() => safeGoBack(ROUTES.tabs)} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  badgeWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
