'use client';

import { useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { track } from '@/lib/analytics';
import { QuoteForm } from '@/components/ErpQuoteForm';
import { QuoteDialog } from '@/components/QuoteDialog';
import { CalcLogProvider, useCalcMeasure } from '@/components/useCalcMeasure';
import { useEstimate } from '@/components/useEstimate';
import { confItems } from '@/lib/calc-measure';
import { ConfiguratorWizard, type ConfHosting } from '@/components/ConfiguratorWizard';
import { CONF_START, confLines, confNote, confOnRequest, needsModels, type ConfChoice } from '@/content/configuratorBuilder';
import { CONFIGURATOR_COPY, type ConfCopy } from '@/content/configuratorCopy';
import { confRequest } from '@/lib/pricing/request';
import { confChoices } from '@/lib/quote/input';

/** Price builder on the 3D configurator page: the wizard and the quote form in its window. */
export function ConfiguratorBuilder({ copy, children }: { copy: ConfCopy; children: React.ReactNode }) {
  const locale = useLocale();
  const [choice, setChoice] = useState<ConfChoice>(CONF_START);
  const [hosting, setHosting] = useState<ConfHosting>('');
  // Asked for a quote without an answer about hosting: point it out.
  const [tried, setTried] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  // From the first time on the form stays mounted, so closing the window loses nothing.
  const [asked, setAsked] = useState(false);
  const [sent, setSent] = useState(false);

  const request = confRequest(choice);
  const { price } = useEstimate(asked ? request : null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState('product');
  const [band, setBand] = useState<string>();
  const log = useCalcMeasure({ tool: 'configurator', root: rootRef, step, items: confItems(choice, hosting), band });

  function openForm(step: number) {
    if (!hosting) {
      setTried(true);
      log('blocked', { step: 'hosting' });
      return;
    }
    if (!asked) track('configurator_builder_form_opened', { step });
    log('form_open', { step: 'contact' });
    setAsked(true);
    setFormOpen(true);
  }

  const hosted = hosting === 'essential' || hosting === 'premium';

  return (
    <CalcLogProvider value={log}>
    <div ref={rootRef}>
      <ConfiguratorWizard
        onStep={setStep}
        onBand={setBand}
        copy={copy}
        choice={choice}
        set={(change) => setChoice((cur) => ({ ...cur, ...change }))}
        hosting={hosting}
        onHosting={setHosting}
        finishLabel={copy.openForm}
        onFinish={openForm}
        finished={sent}
        problem={tried && !hosting ? copy.needHosting : undefined}
      >
        {children}
      </ConfiguratorWizard>

      <QuoteDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          if (!sent) log('form_close', { step });
        }}
        title={copy.formTitle}
        sent={sent}
        okTitle={copy.okTitle}
        okText={copy.okText}
        summary={{
          title: copy.summaryTitle,
          lines: confLines(choice, copy).map((l) => l.text),
          priceLabel: copy.priceLabel,
          price: price?.once,
          priceNote: copy.priceVat,
          extra: [
            ...(needsModels(choice) ? [{ text: copy.priceModels }] : []),
            ...(price && hosted ? [{ text: copy.priceHosting.replace('{price}', (hosting === 'premium' && price.premium) || price.monthly), mint: true }] : []),
          ],
        }}
      >
        {asked && (
          <QuoteForm
            copy={{ next: copy.next, back: copy.back, formText: copy.formText, software: copy.productField, softwarePlaceholder: copy.productPlaceholder, extra: copy.extra, extraPlaceholder: copy.extraPlaceholder, submit: copy.openForm }}
            interest="3d-configurators"
            estimate={request && { ...request, hosted, premium: hosting === 'premium' }}
            quote={confChoices(choice, hosting)}
            onRequest={confOnRequest(choice)}
            onSent={() => {
              setSent(true);
              track('configurator_quote_requested', { size: choice.size, families: choice.families });
            }}
            note={(a) =>
              confNote(choice, {
                product: a.software,
                wishes: a.extra,
                hosting: CONFIGURATOR_COPY.nl.hostingOptions.find((o) => o.id === hosting)?.name,
                language: locale,
              })
            }
          />
        )}
      </QuoteDialog>
    </div>
    </CalcLogProvider>
  );
}
