import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Button, ErrorBoundary, HeaderBackButton, LoadingState, StatusBanner } from '@/components';
import { ROUTES } from '@/constants';
import { useAppStore, useBootstrapStatus, useSettings } from '@/store';
import { ThemeProvider, useTheme } from '@/theme';
import { buildStackHeaderOptions } from '@/utils';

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
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen
          name="(auth)"
          options={{
            animation: 'fade',
            gestureEnabled: false,
          }}
        />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen
          name="calculator"
          options={{
            ...buildStackHeaderOptions(theme, 'Calculator'),
            animation: 'slide_from_right',
            headerLeft: () => (
              <HeaderBackButton fallbackHref={ROUTES.homeTab} label="Back to Home" />
            ),
          }}
        />
        <Stack.Screen
          name="records/[id]"
          options={{
            ...buildStackHeaderOptions(theme, 'Record Details'),
            animation: 'slide_from_right',
            headerLeft: () => (
              <HeaderBackButton fallbackHref={ROUTES.historyTab} label="Back to History" />
            ),
          }}
        />
        <Stack.Screen
          name="categories/[id]"
          options={{
            ...buildStackHeaderOptions(theme, 'Category'),
            animation: 'slide_from_right',
            headerLeft: () => (
              <HeaderBackButton fallbackHref={ROUTES.toolsTab} label="Back to Categories" />
            ),
          }}
        />
        <Stack.Screen
          name="settings/appearance"
          options={{
            ...buildStackHeaderOptions(theme, 'Appearance'),
            animation: 'slide_from_right',
            headerLeft: () => (
              <HeaderBackButton fallbackHref={ROUTES.settingsTab} label="Back to Settings" />
            ),
          }}
        />
        <Stack.Screen
          name="settings/security"
          options={{
            ...buildStackHeaderOptions(theme, 'Security & Lock'),
            animation: 'slide_from_right',
            headerLeft: () => (
              <HeaderBackButton fallbackHref={ROUTES.settingsTab} label="Back to Settings" />
            ),
          }}
        />
        <Stack.Screen
          name="modal/info"
          options={{
            ...buildStackHeaderOptions(theme, 'Workspace Details'),
            presentation: 'modal',
            animation: 'slide_from_bottom',
            headerLeft: () => (
              <HeaderBackButton fallbackHref={ROUTES.tabs} label="Close Workspace Details" />
            ),
          }}
        />
        <Stack.Screen
          name="+not-found"
          options={{
            ...buildStackHeaderOptions(theme, 'Not Found'),
            animation: 'fade',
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
