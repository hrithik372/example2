import type { Href } from 'expo-router';
import { router } from 'expo-router';

import { ROUTES } from '@/constants';
import type { Theme } from '@/theme';

export interface BackNavigator {
  canGoBack: () => boolean;
  back: () => void;
  replace: (href: Href) => void;
}

/**
 * Safely navigates back in the stack; if there is no history (e.g. deep link or reload),
 * replaces with a safe fallback route so the user never hits a dead end.
 */
export function safeGoBack(
  fallback: Href = ROUTES.tabs,
  nav: BackNavigator = router,
): void {
  if (nav.canGoBack()) {
    nav.back();
    return;
  }
  nav.replace(fallback);
}

/**
 * Consistent native stack header styling matching the active theme.
 */
export function buildStackHeaderOptions(theme: Theme, title?: string) {
  return {
    headerShown: true,
    ...(title ? { title } : {}),
    headerStyle: {
      backgroundColor: theme.colors.surface,
    },
    headerTintColor: theme.colors.textPrimary,
    headerShadowVisible: false,
    headerBackTitle: 'Back',
    contentStyle: {
      backgroundColor: theme.colors.background,
    },
  };
}
