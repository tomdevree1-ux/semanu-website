'use client';

import { useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { track } from '@/lib/analytics';
import { QuoteForm } from '@/components/ErpQuoteForm';
import { ConfiguratorWizard, type ConfHosting } from '@/components/ConfiguratorWizard';
import { CONF_START, confNote, confOnRequest, type ConfChoice } from '@/content/configuratorBuilder';
import { CONFIGURATOR_COPY, type ConfCopy } from '@/content/configuratorCopy';
import { confRequest } from '@/lib/pricing/request';
import { confChoices } from '@/lib/quote/input';

/** Price builder on the 3D configurator page: the wizard and the quote form. */
export function ConfiguratorBuilder({ copy, children }: { copy: ConfCopy; children: React.ReactNode }) {
  const locale = useLocale();
  const [choice, setChoice] = useState<ConfChoice>(CONF_START);
  const [hosting, setHosting] = useState<ConfHosting>('');
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const request = confRequest(choice);
  const scroll = (el: Element | null | undefined) =>
    el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });

  function openForm(step: number) {
    if (!formOpen) track('configurator_builder_form_opened', { step });
    setFormOpen(true);
    requestAnimationFrame(() => {
      scroll(formRef.current);
      formRef.current?.querySelector<HTMLInputElement>('input[name="firstname"]')?.focus({ preventScroll: true });
    });
  }

  const nl = CONFIGURATOR_COPY.nl;

  return (
    <div>
      <ConfiguratorWizard
        copy={copy}
        choice={choice}
        set={(change) => setChoice((cur) => ({ ...cur, ...change }))}
        hosting={hosting}
        onHosting={setHosting}
        finishLabel={copy.openForm}
        onFinish={openForm}
        finished={sent}
      >
        {children}
      </ConfiguratorWizard>

      <div ref={formRef} className="scroll-mt-24">
        {sent ? (
          <div role="status" className="mt-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
            <h3 className="h3 text-ok">{copy.okTitle}</h3>
            <p className="mt-2 text-[17px] text-ink-soft">{copy.okText}</p>
          </div>
        ) : formOpen ? (
          <QuoteForm
            copy={{ formTitle: copy.formTitle, formText: copy.formText, software: copy.productField, softwarePlaceholder: copy.productPlaceholder, extra: copy.extra, extraPlaceholder: copy.extraPlaceholder, submit: copy.openForm }}
            interest="3d-configurators"
            estimate={request && { ...request, hosted: hosting === 'yes' }}
            quote={confChoices(choice, hosting === 'yes')}
            onRequest={confOnRequest(choice)}
            onSent={() => {
              setSent(true);
              track('configurator_quote_requested', { size: choice.size, families: choice.families });
            }}
            note={(a) =>
              confNote(choice, {
                product: a.software,
                wishes: a.extra,
                hosting: hosting === 'yes' ? nl.hostYes.name : hosting === 'no' ? nl.hostNo.name : undefined,
                language: locale,
              })
            }
          />
        ) : null}
      </div>
    </div>
  );
}
