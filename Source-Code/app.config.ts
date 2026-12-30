import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'SafeCal',
  slug: 'safecal',
  version: '0.1.0',
  orientation: 'portrait',
  scheme: 'safecal',
  userInterfaceStyle: 'automatic',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.safecal.app',
  },
  android: {
    package: 'com.safecal.app',
    versionCode: 1,
    adaptiveIcon: {
      backgroundColor: '#0F172A',
    },
    permissions: ['USE_BIOMETRIC', 'USE_FINGERPRINT'],
  },
  web: {
    bundler: 'metro',
    output: 'single',
  },
  plugins: [
    'expo-router',
    'expo-status-bar',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#0F172A',
        resizeMode: 'contain',
      },
    ],
    'expo-sqlite',
    'expo-secure-store',
    [
      'expo-local-authentication',
      {
        faceIDPermission: 'Allow SafeCal to unlock your private workspace with Face ID.',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
};

export default config;
