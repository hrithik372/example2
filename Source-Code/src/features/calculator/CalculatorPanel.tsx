import { router } from 'expo-router';
import React from 'react';

import {
  Button,
  Card,
  IconBadge,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { ROUTES } from '@/constants';
import { useTheme } from '@/theme';
import { safeGoBack } from '@/utils';

export function CalculatorPanel() {
  const { theme } = useTheme();

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <Card elevated style={{ gap: theme.spacing.md }}>
        <IconBadge name="calculator" color={theme.colors.accent} size={24} containerSize={52} />
        <SectionHeader
          title="Calculator Workspace"
          subtitle="Dedicated stack route wired with back navigation and modal transitions."
        />
        <StatusBanner
          tone="info"
          title="Calculation engine scheduled for Stages 7 & 11"
          message="Expression parsing, precision formatting, and SQLite save actions plug straight into this screen."
        />
        <Button label="Go to History" onPress={() => router.navigate(ROUTES.historyTab)} />
        <Button label="Back" variant="secondary" onPress={() => safeGoBack(ROUTES.homeTab)} />
      </Card>
    </ScreenContainer>
  );
}
