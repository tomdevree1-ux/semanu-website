import type { ProductPageCopy } from './types';

// Product pages that only differ in the name of the product look like mass produced pages
// to a search engine and give an AI answer nothing to quote. So no two pages share a title,
// a question or an image, and their running text may hardly overlap.

/** At most this share of the word groups of a page may also be on another page. */
export const MAX_OVERLAP = 0.15;
const GROUP = 5;

const clean = (s: string) => s.toLowerCase().replace(/[\u2010\u2011]/g, '-').replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ').trim();

/** Everything that must be the page's own, word for word. */
export function ownTitles(c: ProductPageCopy): string[] {
  return [
    c.metaTitle, c.metaDescription, c.h1, c.heroSub, c.facts?.title, c.demo.title, c.painTitle, ...c.pains.map((p) => p.title),
    c.featuresTitle, ...c.features.map((f) => f.title), c.custom.title, c.documents?.title, c.integrationTitle, c.ownerTitle, c.ownCase?.title, ...(c.ownCase?.steps ?? []).map((s) => s.title),
    c.caseStudy?.title, c.faqTitle, ...c.faq.map((f) => f.q), c.finalTitle,
  ].flatMap((t) => (t ? [clean(t)] : []));
}

const images = (c: ProductPageCopy) => [...c.features.flatMap((f) => (f.image ? [f.image.src] : (f.docs ?? []).map((d) => d.src))), ...(c.documents?.items ?? []).map((d) => d.src), ...(c.ownCase?.steps ?? []).map((s) => s.image.src)];

function groups(c: ProductPageCopy): Set<string> {
  const texts = [
    c.heroSub, c.demo.text, ...c.pains.flatMap((p) => [p.today, p.solution]), c.featuresText, ...c.features.map((f) => f.text), c.custom.text, c.documents?.text,
    c.integrationText, c.ownerText, c.ownCase?.text, ...(c.ownCase?.steps ?? []).map((s) => s.text), c.caseStudy?.text, ...c.faq.map((f) => f.a), c.finalText,
  ];
  return new Set(texts.flatMap((t) => {
    const w = clean(t ?? '').split(' ');
    return w.slice(0, Math.max(0, w.length - GROUP + 1)).map((_, i) => w.slice(i, i + GROUP).join(' '));
  }));
}

/** What two pages in the same language have in common and should not. Empty is good. */
export function tooAlike(a: ProductPageCopy, b: ProductPageCopy): string[] {
  const other = new Set(ownTitles(b));
  const pictures = new Set(images(b));
  const A = groups(a), B = groups(b);
  const shared = [...A].filter((g) => B.has(g)).length / Math.max(1, Math.min(A.size, B.size));
  return [
    ...ownTitles(a).filter((t) => other.has(t)).map((t) => `same title: ${t}`),
    ...images(a).filter((i) => pictures.has(i)).map((i) => `same image: ${i}`),
    ...(shared > MAX_OVERLAP ? [`${Math.round(shared * 100)}% of the text is the same`] : []),
  ];
}
