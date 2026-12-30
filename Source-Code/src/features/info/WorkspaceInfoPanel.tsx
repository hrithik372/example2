import React from 'react';

import { AppText, Button, Card, ScreenContainer, SectionHeader } from '@/components';
import { ROUTES } from '@/constants';
import { useTheme } from '@/theme';
import { safeGoBack } from '@/utils';

export function WorkspaceInfoPanel() {
  const { theme } = useTheme();

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <Card elevated style={{ gap: theme.spacing.md }}>
        <SectionHeader
          title="SafeCal Architecture"
          subtitle="All application code, configs, tests, and local database assets live strictly inside Source-Code."
        />
        <AppText variant="bodySmall" tone="secondary">
          Layered flow: Expo Router screens → Feature slices → Zustand store → Injectable services →
          SQLite repositories.
        </AppText>
        <AppText variant="caption" tone="muted">
          Expo SDK 58 · TypeScript strict · Expo Router · expo-sqlite WAL + migrations · Zustand ·
          Zod
        </AppText>
        <Button label="Close" onPress={() => safeGoBack(ROUTES.tabs)} />
      </Card>
    </ScreenContainer>
  );
}
