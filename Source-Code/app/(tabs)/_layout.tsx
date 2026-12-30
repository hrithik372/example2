import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

import { useTheme } from '@/theme';
import { resolveColorValue, type SafeIconName } from '@/utils';

interface TabConfig {
  name: string;
  title: string;
  icon: SafeIconName;
}

const TAB_CONFIGS: readonly TabConfig[] = [
  { name: 'index', title: 'Home', icon: 'shield-checkmark-outline' },
  { name: 'history', title: 'History', icon: 'time-outline' },
  { name: 'tools', title: 'Tools', icon: 'grid-outline' },
  { name: 'settings', title: 'Settings', icon: 'settings-outline' },
];

export default function TabsLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.textPrimary,
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textMuted,
      }}
    >
      {TAB_CONFIGS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name={tab.icon}
                size={size}
                color={resolveColorValue(color, theme.colors.textMuted)}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
