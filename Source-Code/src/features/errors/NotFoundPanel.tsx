import { router } from 'expo-router';
import React from 'react';

import { Card, EmptyState, ScreenContainer } from '@/components';
import { ROUTES } from '@/constants';
import { useIsLocked } from '@/store';

export function NotFoundPanel() {
  const isLocked = useIsLocked();
  const target = isLocked ? ROUTES.lock : ROUTES.tabs;

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} contentStyle={{ justifyContent: 'center' }}>
      <Card>
        <EmptyState
          title="Screen not found"
          description="The requested route does not exist or could not be opened."
          actionLabel={isLocked ? 'Return to Lock Screen' : 'Return Home'}
          onAction={() => router.replace(target)}
        />
      </Card>
    </ScreenContainer>
  );
}
