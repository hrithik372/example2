import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppText, Button, ErrorBoundary, StatusBanner } from '@/components';
import { useAppStore } from '@/store';
import { ThemeProvider, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore if splash screen is already hidden in dev reload or web.
});

function RootNavigator() {
  const { theme } = useTheme();
  const bootstrapStatus = useAppStore((state) => state.bootstrapStatus);
  const bootstrapError = useAppStore((state) => state.bootstrapError);
  const bootstrap = useAppStore((state) => state.bootstrap);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  useEffect(() => {
    if (bootstrapStatus === 'ready' || bootstrapStatus === 'error') {
      void SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [bootstrapStatus]);

  if (bootstrapStatus === 'idle' || bootstrapStatus === 'loading') {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
        <AppText variant="bodySmall" tone="secondary" style={styles.spacingTop}>
          Initializing SafeCal workspace...
        </AppText>
      </View>
    );
  }

  if (bootstrapStatus === 'error') {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background, padding: 24 }]}>
        <StatusBanner
          tone="danger"
          title="Startup failed"
          message={bootstrapError ?? 'SafeCal could not open its local database.'}
        />
        <Button
          label="Retry Startup"
          onPress={() => void bootstrap()}
          style={styles.spacingTopLarge}
        />
      </View>
    );
  }

  return (
    <>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="modal/info"
          options={{
            presentation: 'modal',
            headerShown: true,
            title: 'Workspace Details',
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.textPrimary,
          }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const themeMode = useAppStore((state) => state.settings.themeMode);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ErrorBoundary>
          <ThemeProvider mode={themeMode}>
            <RootNavigator />
          </ThemeProvider>
        </ErrorBoundary>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacingTop: {
    marginTop: 12,
  },
  spacingTopLarge: {
    marginTop: 16,
  },
});
