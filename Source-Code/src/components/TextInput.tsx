import React from 'react';
import {
  StyleSheet,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from 'react-native';

import { touchTargetMinHeight, useTheme } from '@/theme';

import { AppText } from './AppText';

export interface TextInputProps extends RNTextInputProps {
  label?: string;
  helperText?: string;
  errorText?: string;
}

export function TextInput({ label, helperText, errorText, style, ...rest }: TextInputProps) {
  const { theme } = useTheme();
  const hasError = Boolean(errorText);

  return (
    <View style={styles.wrapper}>
      {label ? (
        <AppText variant="label" tone="secondary" style={{ marginBottom: theme.spacing.xs }}>
          {label}
        </AppText>
      ) : null}
      <RNTextInput
        placeholderTextColor={theme.colors.textMuted}
        accessibilityLabel={rest.accessibilityLabel ?? label}
        style={[
          theme.typography.body,
          styles.input,
          {
            backgroundColor: theme.colors.surfaceMuted,
            borderColor: hasError ? theme.colors.danger : theme.colors.border,
            borderRadius: theme.radii.md,
            color: theme.colors.textPrimary,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
          },
          style,
        ]}
        {...rest}
      />
      {errorText ? (
        <AppText variant="caption" tone="danger" style={{ marginTop: theme.spacing.xs }}>
          {errorText}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" tone="muted" style={{ marginTop: theme.spacing.xs }}>
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  input: {
    minHeight: touchTargetMinHeight,
    borderWidth: 1,
  },
});
