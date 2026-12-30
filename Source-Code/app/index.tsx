import { Redirect } from 'expo-router';
import React from 'react';

import { useAppStore } from '@/store';

export default function IndexGate() {
  const isLocked = useAppStore((state) => state.isLocked);

  if (isLocked) {
    return <Redirect href="/(auth)/lock" />;
  }

  return <Redirect href="/(tabs)" />;
}
