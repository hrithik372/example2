import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
  StatusBanner,
} from '@/components';
import { ROUTES } from '@/constants';
import { useAppStore } from '@/store';
import { useTheme } from '@/theme';

export function LockGatePanel() {
  const { theme } = useTheme();
  const setLocked = useAppStore((state) => state.setLocked);

  const handleUnlock = () => {
    setLocked(false);
    router.replace(ROUTES.tabs);
  };

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} centered>
      <Card elevated style={[styles.card, { gap: theme.spacing.lg }]}>
        <View style={styles.iconWrap}>
          <IconBadge
            name="lock-closed"
            size="xl"
            containerSize={68}
            circular
            color={theme.colors.accent}
            backgroundColor={theme.colors.accentSoft}
          />
        </View>
        <View style={{ gap: theme.spacing.xs }}>
          <AppText variant="title" style={styles.centered}>
            Workspace Locked
          </AppText>
          <AppText variant="body" tone="secondary" style={styles.centered}>
            PIN and biometric authentication will be wired here in Stage 9.
          </AppText>
        </View>
        <StatusBanner
          tone="info"
          title="Security Service Ready"
          message="Authentication guard, biometric capability checks, and route redirection are decoupled."
        />
        <Button
          label="Unlock Preview Shell"
          size="lg"
          leftIcon="lock-open-outline"
          onPress={handleUnlock}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'stretch',
  },
  iconWrap: {
    alignSelf: 'center',
  },
  centered: {
    textAlign: 'center',
  },
});
