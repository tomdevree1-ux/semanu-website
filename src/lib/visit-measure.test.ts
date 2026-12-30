import { describe, expect, it, vi } from 'vitest';
import { track } from './analytics';
import { GOAL_EVENT, linkMark, scrollDepth } from './visit-measure';

describe('measuring a page view', () => {
  it('gives the scroll depth in percent', () => {
    expect(scrollDepth(0, 1000, 4000)).toBe(25);
    expect(scrollDepth(3000, 1000, 4000)).toBe(100);
    expect(scrollDepth(0, 1000, 800)).toBe(100);
    expect(scrollDepth(-50, 1000, 4000)).toBe(24);
  });

  it('reads the mark in our own links', () => {
    expect(linkMark('?from=mail')).toBe('mail');
    expect(linkMark('?from=mail.winkon-482')).toBe('mail.winkon-482');
    expect(linkMark('?utm_source=chatgpt.com')).toBe('chatgpt.com');
    expect(linkMark('?utm_source=x&utm_medium=email')).toBe('mail');
    expect(linkMark('?gclid=abc')).toBe('ads');
    expect(linkMark('')).toBe('');
  });

  it('reports a request without Google Analytics too', () => {
    const seen = vi.fn();
    const listener = (e: Event) => seen((e as CustomEvent).detail);
    window.addEventListener(GOAL_EVENT, listener);
    track('contact_request_submitted', { lang: 'nl' });
    track('contact_form_started');
    window.removeEventListener(GOAL_EVENT, listener);
    expect(seen.mock.calls).toEqual([['contact']]);
  });
});
