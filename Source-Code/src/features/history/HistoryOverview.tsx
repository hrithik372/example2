import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';

import { Card, EmptyState, ScreenContainer } from '@/components';
import { ROUTES } from '@/constants';
import { useTheme } from '@/theme';

export function HistoryOverview() {
  const { theme } = useTheme();

  return (
    <ScreenContainer contentStyle={{ justifyContent: 'center' }}>
      <Card>
        <EmptyState
          icon={<Ionicons name="time-outline" size={36} color={theme.colors.accent} />}
          title="No records yet"
          description="Saved SafeCal records, search, and filters arrive in Stages 11–13. Open the calculator workspace to continue exploring."
          actionLabel="Open Calculator"
          onAction={() => router.push(ROUTES.calculator)}
        />
      </Card>
    </ScreenContainer>
  );
}
