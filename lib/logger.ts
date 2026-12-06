import { randomUUID } from 'node:crypto';

export type LogLevel = 'info' | 'warn' | 'error';

const REDACTED_KEYS = /password|token|secret|authorization|cookie|apikey|api_key|signature|privatekey/i;

function sanitizeContext(value: unknown, depth = 0): unknown {
  if (depth > 4) return '[Truncated]';
  if (value === null || value === undefined) return value;
  if (value instanceof Error) {
    return { name: value.name, message: value.message };
  }
  if (Array.isArray(value)) {
    return value.slice(0, 20).map((item) => sanitizeContext(item, depth + 1));
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = REDACTED_KEYS.test(k) ? '[REDACTED]' : sanitizeContext(v, depth + 1);
    }
    return out;
  }
  return value;
}

export function emitLog(
  level: LogLevel,
  event: string,
  context?: Record<string, unknown>,
  requestId?: string
): void {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    event,
    requestId: requestId || randomUUID(),
    ...(context ? { context: sanitizeContext(context) } : {}),
  };
  const line = JSON.stringify(entry);
  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.info(line);
  }
}

export const logger = {
  info: (event: string, context?: Record<string, unknown>, requestId?: string) =>
    emitLog('info', event, context, requestId),
  warn: (event: string, context?: Record<string, unknown>, requestId?: string) =>
    emitLog('warn', event, context, requestId),
  error: (event: string, context?: Record<string, unknown>, requestId?: string) =>
    emitLog('error', event, context, requestId),
};
