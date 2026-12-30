import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from 'react-native';

import { touchTargetMinHeight, useTheme } from '@/theme';
import type { SafeIconName } from '@/utils';

import { AppIcon } from './AppIcon';
import { AppText } from './AppText';

export interface TextInputProps extends RNTextInputProps {
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  leftIcon?: SafeIconName;
  rightIcon?: SafeIconName;
  onRightIconPress?: () => void;
  rightIconLabel?: string;
}

export function TextInput({
  label,
  helperText,
  errorText,
  required = false,
  leftIcon,
  rightIcon,
  onRightIconPress,
  rightIconLabel,
  onFocus,
  onBlur,
  style,
  ...rest
}: TextInputProps) {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(errorText);

  const borderColor = hasError
    ? theme.colors.danger
    : focused
      ? theme.colors.focusRing
      : theme.colors.border;

  return (
    <View style={styles.wrapper}>
      {label ? (
        <AppText variant="label" tone="secondary" style={{ marginBottom: theme.spacing.xs }}>
          {label.toUpperCase()}
          {required ? ' *' : ''}
        </AppText>
      ) : null}
      <View
        style={[
          styles.fieldContainer,
          {
            backgroundColor: theme.colors.surfaceMuted,
            borderColor,
            borderWidth: focused || hasError ? 1.5 : 1,
            borderRadius: theme.radii.md,
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.sm,
          },
        ]}
      >
        {leftIcon ? (
          <AppIcon
            name={leftIcon}
            size="sm"
            color={focused ? theme.colors.accent : theme.colors.textMuted}
          />
        ) : null}
        <RNTextInput
          placeholderTextColor={theme.colors.textMuted}
          accessibilityLabel={rest.accessibilityLabel ?? label}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            theme.typography.body,
            styles.input,
            {
              color: theme.colors.textPrimary,
            },
            style,
          ]}
          {...rest}
        />
        {rightIcon ? (
          onRightIconPress ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={rightIconLabel ?? 'Input action'}
              hitSlop={8}
              onPress={onRightIconPress}
            >
              <AppIcon name={rightIcon} size="sm" tone="muted" />
            </Pressable>
          ) : (
            <AppIcon name={rightIcon} size="sm" tone="muted" />
          )
        ) : null}
      </View>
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
  fieldContainer: {
    minHeight: touchTargetMinHeight,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingVertical: 10,
  },
});
