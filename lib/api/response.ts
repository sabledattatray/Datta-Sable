import { NextResponse } from 'next/server';
import type { z } from 'zod';

/**
 * Parses and validates a JSON request body against a Zod schema.
 */
export async function parseJsonBody<T>(
  req: Request,
  schema: z.ZodType<T>
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 }),
    };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Invalid request payload.' },
        { status: 400 }
      ),
    };
  }

  return { ok: true, data: parsed.data };
}

/**
 * Returns a sanitized JSON error response without leaking internal stack or database messages.
 */
export function apiError(message: string, status = 500, headers?: HeadersInit): NextResponse {
  return NextResponse.json({ error: message }, { status, headers });
}
