import 'server-only';
import { needsModels } from '@/content/configuratorBuilder';
import { EXTRA_COPY } from '@/content/offerCopy';
import { fill } from './content';
import type { QuoteInput } from './input';

// How long it takes, by the one-off price in euro: every option has a price that follows the
// work in it. Weeks count from the first payment, once all information is there. Set by Tom on
// 27 December 2026; he can replace the milestones per offer in SEMANU OPS.

export type Milestone = { name: string; when: string };
type Range = [from: number, to: number];
/** `live` null: too large for one go-live, it goes in phases. */
type Step = { upTo: number; test: Range; live: Range | null };

const CONFIGURATOR: Step[] = [
  { upTo: 5_000, test: [2, 3], live: [4, 6] },
  { upTo: 10_000, test: [3, 5], live: [6, 9] },
  { upTo: 20_000, test: [4, 6], live: [9, 13] },
  { upTo: Infinity, test: [6, 10], live: [13, 18] },
];
const ERP: Step[] = [
  { upTo: 25_000, test: [6, 8], live: [10, 14] },
  { upTo: 60_000, test: [8, 12], live: [16, 22] },
  { upTo: 100_000, test: [10, 14], live: [24, 32] },
  { upTo: Infinity, test: [10, 14], live: null },
];
/** SEMANU makes the 3D models. */
const MODELS: Range = [1, 2];

const plus = (a: Range, b: Range): Range => [a[0] + b[0], a[1] + b[1]];

export function weeks(kind: QuoteInput['choices']['kind'], euros: number, models: boolean): { test: Range; live: Range | null } {
  const { test, live } = (kind === 'erp' ? ERP : CONFIGURATOR).find((s) => euros <= s.upTo)!;
  return models ? { test: plus(test, MODELS), live: live && plus(live, MODELS) } : { test, live };
}

export function defaultPlanning(input: Pick<QuoteInput, 'choices' | 'lang'>, euros: number): Milestone[] {
  const { choices } = input;
  const conf = choices.kind === 'custom' ? null : choices.conf;
  const { test, live } = weeks(choices.kind, euros, !!conf && needsModels(conf));
  const copy = EXTRA_COPY[input.lang];
  const say = (s: string, [from, to]: Range) => fill(s, { from, to });
  const when = [
    copy.milestones[0].when,
    copy.milestones[1].when,
    say(live ? copy.weeks.test : copy.weeks.testPhase, test),
    // The working days to test are those of the general terms (article 5).
    fill(copy.milestones[3].when, { n: choices.kind === 'configurator' ? 10 : 15 }),
    live ? say(copy.weeks.live, live) : copy.weeks.livePhases,
  ];
  return copy.milestones.map((m, i) => ({ name: m.name, when: when[i] }));
}
