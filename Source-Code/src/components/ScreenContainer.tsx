import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useResponsive } from '@/hooks';
import { useTheme } from '@/theme';

export interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  avoidKeyboard?: boolean;
  centered?: boolean;
  edges?: Edge[];
  contentStyle?: ViewStyle;
}

export function ScreenContainer({
  children,
  scrollable = true,
  avoidKeyboard = false,
  centered = false,
  edges = ['left', 'right'],
  contentStyle,
}: ScreenContainerProps) {
  const { theme } = useTheme();
  const responsive = useResponsive();

  const innerStyle: ViewStyle = {
    width: '100%',
    maxWidth: responsive.contentMaxWidth,
    alignSelf: 'center',
    paddingHorizontal: responsive.horizontalPadding,
    paddingVertical: responsive.sectionGap,
    gap: responsive.sectionGap,
    ...(centered ? { justifyContent: 'center' as const } : {}),
  };

  const body = scrollable ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, innerStyle, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, innerStyle, contentStyle]}>{children}</View>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.safeArea, { backgroundColor: theme.colors.background }]}
    >
      {avoidKeyboard ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {body}
        </KeyboardAvoidingView>
      ) : (
        body
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
