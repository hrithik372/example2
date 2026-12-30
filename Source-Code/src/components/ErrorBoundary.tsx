import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { logger } from '@/services/logger/loggerService';
import { darkPalette, radii, spacing, touchTargetMinHeight, typography } from '@/theme';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    logger.error('ErrorBoundary', 'Unhandled render error', {
      error,
      componentStack: info.componentStack,
    });
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: null });
  };

  override render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>
          {this.state.errorMessage ?? 'SafeCal encountered an unexpected error.'}
        </Text>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={this.handleReset}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
    backgroundColor: darkPalette.background,
    gap: spacing.md,
  },
  title: {
    ...typography.title,
    color: darkPalette.textPrimary,
  },
  message: {
    ...typography.bodySmall,
    color: darkPalette.textMuted,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    backgroundColor: darkPalette.accent,
    minHeight: touchTargetMinHeight,
    justifyContent: 'center',
  },
  buttonText: {
    ...typography.subtitle,
    color: darkPalette.textInverse,
  },
});
