'use client';

import { useEffect, useState } from 'react';
import { confLines } from '@/content/configuratorBuilder';
import type { ConfCopy } from '@/content/configuratorCopy';
import { PRICE_EXAMPLES, PRICE_EXAMPLES_COPY } from '@/content/priceExamples';

/**
 * Three prices in text. The page works them out in euro on the server, with the price list
 * of the calculator; a visitor from outside the euro gets his own currency, as in the calculator.
 */
export function PriceExamples({ locale, copy, prices: euro }: { locale: string; copy: ConfCopy; prices: { once: string; monthly: string }[] }) {
  const [prices, setPrices] = useState(euro);
  useEffect(() => {
    fetch(`/api/price-examples?locale=${locale}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((r) => r?.prices && setPrices(r.prices))
      .catch(() => {});
  }, [locale]);
  const c = PRICE_EXAMPLES_COPY[locale as keyof typeof PRICE_EXAMPLES_COPY] ?? PRICE_EXAMPLES_COPY.en;
  return (
    <div className="mt-[clamp(40px,4.6vw,72px)]">
      <h2 className="max-w-[26ch] text-balance font-display font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-[clamp(28px,3vw,44px)]">{c.title.replace(/3D-/g, '3D\u2011')}</h2>
      <p className="mt-4 max-w-[60ch] text-[clamp(17px,1.2vw,19px)] leading-relaxed text-ink-soft">{c.text}</p>
      <div className="mt-[clamp(24px,2.6vw,40px)] grid gap-6 lg:grid-cols-3">
        {PRICE_EXAMPLES.map((conf, i) => (
          <div key={c.names[i]} className="flex flex-col rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
            <h3 className="font-display text-[clamp(20px,1.7vw,26px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{c.names[i]}</h3>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[16px] leading-relaxed text-ink-soft marker:text-mint-deep">
              {[...(conf.families === 1 ? [c.oneFamily] : []), ...confLines(conf, copy).map((l) => l.text)].map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="mt-auto pt-6">
              <p className="text-ink-soft"><strong className="font-display text-[clamp(26px,2.2vw,34px)] font-semibold tracking-[-0.02em] text-navy">{prices[i].once}</strong> <span className="whitespace-nowrap">{copy.priceVat}</span></p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.optional.replace('{price}', prices[i].monthly)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
