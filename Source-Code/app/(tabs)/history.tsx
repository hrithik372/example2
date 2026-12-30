import { Ionicons } from '@expo/vector-icons';
import React from 'react';

import { Card, EmptyState, ScreenContainer } from '@/components';
import { useTheme } from '@/theme';

export default function HistoryScreen() {
  const { theme } = useTheme();

  return (
    <ScreenContainer contentStyle={{ justifyContent: 'center' }}>
      <Card>
        <EmptyState
          icon={<Ionicons name="time-outline" size={36} color={theme.colors.accent} />}
          title="No records yet"
          description="Saved SafeCal records, search, filters, and detail views will be connected in Stages 11–13."
        />
      </Card>
    </ScreenContainer>
  );
}
