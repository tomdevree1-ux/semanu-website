import 'server-only';
import { env } from '@/lib/env';
import { submitContactHeaders } from '@/lib/semanu-leads';

/**
 * Forwards a secrets request to the SEMANU edge function secret-share, with the
 * shared secret and the visitor IP (same pattern as the contact form). The edge
 * function refuses anything that does not carry the shared secret, so the
 * secrets API only works through this server, after Turnstile.
 */
export const SECRET_ACTIONS = ['start', 'create', 'peek', 'request_code', 'open'] as const;
export type SecretAction = (typeof SECRET_ACTIONS)[number];

export function isSecretAction(a: unknown): a is SecretAction {
  return typeof a === 'string' && (SECRET_ACTIONS as readonly string[]).includes(a);
}

/** Fields the browser may send per action; everything else is dropped. */
export const ALLOWED_FIELDS: Record<SecretAction, string[]> = {
  start: ['sender', 'recipient', 'label', 'lang'],
  create: ['id', 'session', 'code', 'mode', 'key', 'ciphertext', 'iv', 'kdf_salt', 'has_password', 'key_check'],
  peek: ['id', 'access'],
  request_code: ['id', 'access'],
  open: ['id', 'access', 'code', 'check'],
};

export function pickFields(action: SecretAction, body: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { action };
  for (const k of ALLOWED_FIELDS[action]) if (k in body) out[k] = body[k];
  return out;
}

export async function forwardToSecretShare(
  payload: Record<string, unknown>,
  visitorIp?: string,
): Promise<{ status: number; data: Record<string, unknown> }> {
  const key = env.semanuSupabaseAnonKey;
  if (!key || !env.semanuEuForwardSecret) {
    console.error('[secrets] SEMANU_SUPABASE_ANON_KEY or SEMANU_EU_FORWARD_SECRET is not set');
    return { status: 503, data: { ok: false, error: 'generic' } };
  }
  try {
    const res = await fetch(`${env.semanuSupabaseUrl}/functions/v1/secret-share`, {
      method: 'POST',
      headers: submitContactHeaders(key, env.semanuEuForwardSecret, visitorIp),
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000),
      cache: 'no-store',
    });
    const data = ((await res.json().catch(() => null)) ?? { ok: false, error: 'generic' }) as Record<string, unknown>;
    if (res.status >= 500) console.error(`[secrets] secret-share answered ${res.status}`);
    return { status: res.status, data };
  } catch (err) {
    console.error('[secrets] secret-share unreachable:', err);
    return { status: 502, data: { ok: false, error: 'generic' } };
  }
}
