import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, Card, ScreenContainer, StatusBanner } from '@/components';
import { useAppStore } from '@/store';
import { useTheme } from '@/theme';

export default function LockScreen() {
  const { theme } = useTheme();
  const setLocked = useAppStore((state) => state.setLocked);

  const handleUnlock = () => {
    setLocked(false);
    router.replace('/(tabs)');
  };

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} contentStyle={styles.container}>
      <Card elevated style={styles.card}>
        <View style={[styles.iconCircle, { backgroundColor: theme.colors.accentSoft }]}>
          <Ionicons name="lock-closed" size={28} color={theme.colors.accent} />
        </View>
        <AppText variant="title" style={styles.centered}>
          Workspace Locked
        </AppText>
        <AppText variant="body" tone="secondary" style={styles.centered}>
          PIN and biometric authentication will be wired here in Stage 9.
        </AppText>
        <StatusBanner
          tone="info"
          title="Phase A Shell"
          message="Authentication guard and route redirection are active."
        />
        <Button label="Unlock Preview Shell" onPress={handleUnlock} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  card: {
    gap: 16,
    alignItems: 'stretch',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centered: {
    textAlign: 'center',
  },
});
