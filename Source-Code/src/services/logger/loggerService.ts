const REDACTED_KEYS = new Set([
  'pin',
  'passcode',
  'password',
  'secret',
  'token',
  'hash',
  'salt',
  'notes',
  'expression',
  'resultValue',
]);

export type LogLevel = 'info' | 'warn' | 'error';

export interface LogMetadata {
  [key: string]: unknown;
}

export interface LoggerService {
  info(scope: string, message: string, meta?: LogMetadata): void;
  warn(scope: string, message: string, meta?: LogMetadata): void;
  error(scope: string, message: string, meta?: LogMetadata): void;
}

export function redactMetadata(meta?: LogMetadata): LogMetadata | undefined {
  if (!meta) {
    return undefined;
  }

  const sanitized: LogMetadata = {};
  for (const [key, value] of Object.entries(meta)) {
    if (REDACTED_KEYS.has(key.toLowerCase()) || REDACTED_KEYS.has(key)) {
      sanitized[key] = '[REDACTED]';
    } else if (value instanceof Error) {
      sanitized[key] = { name: value.name, message: value.message };
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

function writeLog(level: LogLevel, scope: string, message: string, meta?: LogMetadata): void {
  const safeMeta = redactMetadata(meta);
  const prefix = `[SafeCal:${scope}] ${message}`;

  if (level === 'error') {
    if (safeMeta) {
      console.error(prefix, safeMeta);
    } else {
      console.error(prefix);
    }
    return;
  }

  if (safeMeta) {
    console.warn(prefix, safeMeta);
  } else if (level === 'warn') {
    console.warn(prefix);
  }
}

export const logger: LoggerService = {
  info(scope, message, meta) {
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      writeLog('info', scope, message, meta);
    }
  },
  warn(scope, message, meta) {
    writeLog('warn', scope, message, meta);
  },
  error(scope, message, meta) {
    writeLog('error', scope, message, meta);
  },
};
