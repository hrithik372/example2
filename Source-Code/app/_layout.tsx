import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Button, ErrorBoundary, LoadingState, StatusBanner } from '@/components';
import { useAppStore, useBootstrapStatus, useSettings } from '@/store';
import { ThemeProvider, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore if splash screen is already hidden in dev reload or web.
});

function RootNavigator() {
  const { theme } = useTheme();
  const bootstrapStatus = useBootstrapStatus();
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
    return <LoadingState message="Initializing SafeCal workspace..." />;
  }

  if (bootstrapStatus === 'error') {
    return (
      <View
        style={[
          styles.centered,
          { backgroundColor: theme.colors.background, padding: theme.spacing.xxl },
        ]}
      >
        <StatusBanner
          tone="danger"
          title="Startup failed"
          message={bootstrapError ?? 'SafeCal could not open its local database.'}
        />
        <Button
          label="Retry Startup"
          onPress={() => void bootstrap()}
          style={{ marginTop: theme.spacing.lg }}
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
  const settings = useSettings();

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ErrorBoundary>
          <ThemeProvider mode={settings.themeMode}>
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
});
