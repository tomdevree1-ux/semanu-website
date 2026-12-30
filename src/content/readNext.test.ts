import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { nextStart, pick } from '@/components/services/readNextPick';
import { NO_PAGE, READ_NEXT } from './readNext';

const files = fs.readdirSync(path.join(process.cwd(), 'content', 'blog'));
const slugs = new Set(files.filter((f) => f.endsWith('.nl.md')).map((f) => f.slice(0, -'.nl.md'.length)));
const placed = new Set<string>(Object.values(READ_NEXT).flat());

describe('articles on the service pages', () => {
  it('places every blog on a page or says why not', () => {
    expect([...slugs].filter((s) => !placed.has(s) && !NO_PAGE[s])).toEqual([]);
  });
  it('names only blogs that exist, never in both lists', () => {
    expect([...placed, ...Object.keys(NO_PAGE)].filter((s) => !slugs.has(s))).toEqual([]);
    expect([...placed].filter((s) => NO_PAGE[s])).toEqual([]);
  });
  it('gives every placed blog a cover', () => {
    for (const s of placed) expect(fs.readFileSync(path.join(process.cwd(), 'content', 'blog', `${s}.nl.md`), 'utf8'), s).toMatch(/^cover: .+/m);
  });
  it('shows another pair after a refresh and every article in turn', () => {
    for (const n of [3, 4, 5, 6]) {
      let start = 0;
      const seen = new Set(pick(n, start));
      for (let i = 0; i < n; i++) {
        const before = pick(n, start).sort().join();
        start = nextStart(n, start);
        expect(pick(n, start).sort().join(), `${n} articles`).not.toBe(before);
        pick(n, start).forEach((x) => seen.add(x));
      }
      expect(seen.size).toBe(n);
    }
    expect(pick(2, 0)).toEqual([0, 1]);
    expect(pick(1, 0)).toEqual([0]);
  });
});
