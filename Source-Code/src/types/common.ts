export type EntityId = string;
export type ISODateString = string;

export type AppErrorCode =
  | 'VALIDATION_ERROR'
  | 'DATABASE_ERROR'
  | 'NOT_FOUND'
  | 'SECURITY_ERROR'
  | 'UNKNOWN_ERROR';

export interface AppError {
  code: AppErrorCode;
  message: string;
  cause?: unknown;
}

export type Result<T, E = AppError> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export type AsyncStatus = 'idle' | 'loading' | 'ready' | 'error';

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E = AppError>(error: E): Result<never, E> {
  return { ok: false, error };
}

export function toAppError(
  error: unknown,
  code: AppErrorCode = 'UNKNOWN_ERROR',
  fallbackMessage = 'An unexpected error occurred.',
): AppError {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'message' in error &&
    typeof (error as AppError).message === 'string'
  ) {
    return error as AppError;
  }

  return {
    code,
    message: error instanceof Error && error.message ? error.message : fallbackMessage,
    cause: error,
  };
}
