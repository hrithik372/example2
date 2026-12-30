import { router } from 'expo-router';
import React from 'react';

import { Card, EmptyState, IconBadge, ScreenContainer } from '@/components';
import { ROUTES } from '@/constants';
import { useIsLocked } from '@/store';
import { useTheme } from '@/theme';

export function NotFoundPanel() {
  const { theme } = useTheme();
  const isLocked = useIsLocked();
  const target = isLocked ? ROUTES.lock : ROUTES.tabs;

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} centered>
      <Card elevated>
        <EmptyState
          icon={
            <IconBadge
              name="compass-outline"
              size="xl"
              containerSize={64}
              circular
              color={theme.colors.danger}
              backgroundColor={theme.colors.dangerSoft}
            />
          }
          title="Screen not found"
          description="The requested route does not exist or could not be opened."
          actionLabel={isLocked ? 'Return to Lock Screen' : 'Return Home'}
          onAction={() => router.replace(target)}
        />
      </Card>
    </ScreenContainer>
  );
}
