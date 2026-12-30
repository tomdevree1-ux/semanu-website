/**
 * Reads a JSON body with a hard limit on its size. Route handlers have no limit
 * of their own: one request with a body of hundreds of megabytes could fill the
 * memory of the small server. Returns null for a body that is too large, empty
 * or not valid JSON, so the caller answers with its normal validation error.
 */
export async function readJson(req: Request, maxBytes = 64_000): Promise<unknown> {
  const text = await readText(req, maxBytes);
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** The body as text, or null when it is larger than the limit. */
export async function readText(req: Request, maxBytes: number): Promise<string | null> {
  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > maxBytes || !req.body) return null;
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel().catch(() => {});
        return null;
      }
      chunks.push(value);
    }
    return Buffer.concat(chunks).toString('utf8');
  } catch {
    return null;
  }
}
