import { describe, it, expect, vi, afterEach } from 'vitest';
import { getAllPosts, getPost, isPostPublished } from './blog';
process.env.SITE_ENV = 'production';
afterEach(() => vi.useRealTimers());
describe('scheduled post', () => {
  it('hidden before 2 Jan 2027', async () => {
    vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-12-15T10:00:00Z'));
    expect(isPostPublished('nl', 'build-or-outsource-software-ai')).toBe(false);
    expect(await getPost('nl', 'build-or-outsource-software-ai')).toBeNull();
    const old = await getPost('nl', 'software-built-with-ai');
    expect(old!.html).not.toContain('build-or-outsource');
    expect(old!.html).not.toContain('literatuurstudie');
  });
  it('staging shows scheduled posts', async () => {
    vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-12-15T10:00:00Z'));
    process.env.SITE_ENV = 'staging';
    expect(isPostPublished('nl', 'build-or-outsource-software-ai')).toBe(true);
    process.env.SITE_ENV = 'production';
  });
  it('visible from 2 Jan 2027 Brussels', async () => {
    vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2027-01-01T23:30:00Z'));
    expect(isPostPublished('en', 'build-or-outsource-software-ai')).toBe(true);
    for (const l of ['nl','en','de','fr','es']) {
      const p = await getPost(l, 'build-or-outsource-software-ai');
      expect(p!.meta.articleType).toBe('ScholarlyArticle');
      expect(p!.meta.citations.length).toBe(20);
      expect(p!.meta.author).toBe('Tom de Vree');
      expect((p!.html.match(/<figure/g) || []).length).toBe(2);
      expect((p!.html.match(/<\/svg>/g) || []).length).toBe(2);
      expect(p!.html).toContain('class="blog-tldr"');
      expect(p!.html).toContain('<table');
      expect(p!.html).not.toMatch(/[—–]/);
    }
    const old = await getPost('nl', 'software-built-with-ai');
    expect(old!.html).toContain('href="/nl/blog/build-or-outsource-software-ai"');
  });
});
