import { router } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

import { AppText, Button, Card, ScreenContainer } from '@/components';

export default function InfoModal() {
  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <Card elevated style={styles.card}>
        <AppText variant="heading">SafeCal Architecture</AppText>
        <AppText variant="body" tone="secondary">
          All application code, configs, tests, and local database assets live strictly inside the
          Source-Code directory.
        </AppText>
        <AppText variant="bodySmall" tone="muted">
          Phase A active: Expo SDK 58 · TypeScript strict · Expo Router · expo-sqlite WAL +
          migrations · Zustand · Zod
        </AppText>
        <Button label="Close" onPress={() => router.back()} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
});
