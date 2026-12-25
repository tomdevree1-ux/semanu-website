'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import type { Estimate, EstimateRequest } from '@/lib/pricing/request';

/**
 * Price for the choices, from the server. While a new one is on its way `busy` is
 * true and the last one stays; without an answer there is no price at all, so an
 * old amount never stands next to newer choices.
 */
export function useEstimate(choices: EstimateRequest | null): { price: Estimate | null; busy: boolean } {
  const locale = useLocale();
  const key = choices ? JSON.stringify({ locale, choices }) : '';
  const [state, setState] = useState<{ key: string; price: Estimate | null }>({ key: '', price: null });
  useEffect(() => {
    if (!key) return;
    const gone = new AbortController();
    const ask = async (again: boolean): Promise<void> => {
      try {
        const res = await fetch('/api/estimate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: key, signal: gone.signal });
        if (!res.ok) throw new Error(String(res.status));
        setState({ key, price: (await res.json()) as Estimate });
      } catch {
        if (gone.signal.aborted) return;
        if (!again) return setState({ key, price: null });
        await new Promise((r) => setTimeout(r, 1500));
        if (!gone.signal.aborted) await ask(false);
      }
    };
    const timer = window.setTimeout(() => void ask(true), 180);
    return () => {
      window.clearTimeout(timer);
      gone.abort();
    };
  }, [key]);
  return { price: key ? state.price : null, busy: !!key && state.key !== key };
}
