import { router } from 'expo-router';
import React from 'react';

import { Card, EmptyState, IconBadge, ScreenContainer } from '@/components';
import { ROUTES } from '@/constants';
import { useTheme } from '@/theme';

export function HistoryOverview() {
  const { theme } = useTheme();

  return (
    <ScreenContainer centered>
      <Card elevated>
        <EmptyState
          icon={
            <IconBadge
              name="time-outline"
              size="xl"
              containerSize={64}
              circular
              color={theme.colors.accent}
              backgroundColor={theme.colors.accentSoft}
            />
          }
          title="No records yet"
          description="Saved SafeCal records, search, and filters arrive in Stages 11–13. Open the calculator workspace to continue exploring."
          actionLabel="Open Calculator"
          onAction={() => router.push(ROUTES.calculator)}
        />
      </Card>
    </ScreenContainer>
  );
}
