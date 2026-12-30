import React, { useEffect, useState } from 'react';

import {
  AppText,
  Button,
  Card,
  EmptyState,
  LoadingState,
  ScreenContainer,
  SectionHeader,
  StatusBanner,
} from '@/components';
import { ROUTES } from '@/constants';
import { recordsService } from '@/services';
import { useTheme } from '@/theme';
import type { SafeCalRecord } from '@/types';
import { safeGoBack } from '@/utils';

export interface RecordDetailPanelProps {
  recordId: string;
}

interface LoadState {
  loadedForId: string | null;
  record: SafeCalRecord | null;
  errorMessage: string | null;
}

export function RecordDetailPanel({ recordId }: RecordDetailPanelProps) {
  const { theme } = useTheme();
  const [state, setState] = useState<LoadState>({
    loadedForId: null,
    record: null,
    errorMessage: null,
  });

  useEffect(() => {
    let active = true;

    void recordsService.getById(recordId).then((result) => {
      if (!active) {
        return;
      }
      if (result.ok) {
        setState({ loadedForId: recordId, record: result.value, errorMessage: null });
      } else {
        setState({ loadedForId: recordId, record: null, errorMessage: result.error.message });
      }
    });

    return () => {
      active = false;
    };
  }, [recordId]);

  if (state.loadedForId !== recordId) {
    return <LoadingState message="Loading record..." />;
  }

  if (!state.record) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']} contentStyle={{ justifyContent: 'center' }}>
        <Card>
          <EmptyState
            title="Record unavailable"
            description={state.errorMessage ?? 'This record could not be found.'}
            actionLabel="Back to History"
            onAction={() => safeGoBack(ROUTES.historyTab)}
          />
        </Card>
      </ScreenContainer>
    );
  }

  const { record } = state;

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <Card elevated style={{ gap: theme.spacing.md }}>
        <SectionHeader title={record.title} subtitle={`Expression: ${record.expression}`} />
        <AppText variant="display">{record.resultValue}</AppText>
        {record.notes ? (
          <AppText variant="bodySmall" tone="secondary">
            {record.notes}
          </AppText>
        ) : null}
        <StatusBanner
          tone="info"
          title="Edit & soft-delete actions"
          message="Full editing and undo deletion connect here in Stage 13."
        />
        <Button
          label="Back to History"
          variant="secondary"
          onPress={() => safeGoBack(ROUTES.historyTab)}
        />
      </Card>
    </ScreenContainer>
  );
}
