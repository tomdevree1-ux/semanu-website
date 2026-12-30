import { describe, expect, it } from 'vitest';
import { readJson } from './read-json';

const post = (body: BodyInit, headers?: HeadersInit) =>
  new Request('https://x.test/', { method: 'POST', body, headers, duplex: 'half' } as RequestInit);

describe('readJson', () => {
  it('reads a normal body', async () => {
    expect(await readJson(post('{"a":"é"}'))).toEqual({ a: 'é' });
  });
  it('refuses broken JSON and an empty body', async () => {
    expect(await readJson(post('{'))).toBeNull();
    expect(await readJson(new Request('https://x.test/', { method: 'POST' }))).toBeNull();
  });
  it('stops reading a stream without a length once the limit is passed', async () => {
    let sent = 0;
    const stream = new ReadableStream({
      pull(c) {
        sent += 1;
        c.enqueue(new Uint8Array(1000).fill(32));
        if (sent > 5000) c.close();
      },
    });
    expect(await readJson(post(stream), 10_000)).toBeNull();
    expect(sent).toBeLessThan(50);
  });
});
