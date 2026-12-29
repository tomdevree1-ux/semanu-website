import { CONTACT_EMAIL, PHONE_DISPLAY } from '@/lib/contact';
import { env } from '@/lib/env';
import { isPostPublished } from '@/lib/blog';
import { getProductPage, productPath } from '@/content/configurators';

/**
 * llms.txt: the file AI assistants (ChatGPT, Claude, Perplexity, Copilot) read
 * to describe SEMANU accurately. Contact details come from the same source as the
 * site. The case lines are written here in English and labelled with the two
 * services (the references page itself is left as it is for now), so this file
 * never describes services SEMANU no longer sells.
 * Amounts are deliberately not listed: the calculators on the site show them.
 */
const CASES = [
  '- Interactive kiosk (3D configurator): customers configure their products themselves on an interactive kiosk, live in 3D and with the right price straight away.',
  '- Poortland Operations (custom ERP): Poortland makes and installs gates and canopies, with its own workshop in Mechelen, Belgium. One platform for office, workshop and site takes an order from enquiry to invoice: a price engine for 146 gate models, estimates and quotes, project files, planning, job sheets on the tablet with a customer signature, invoicing with export to Exact Online, and time registration.',
  '- SEMANU platform (business software): leads, quotes, NDAs and documents in one auditable flow, so one person runs dozens of engagements without admin overhead.',
  '- 3D configurator for online ordering (3D configurator): customers configure and order a complex product themselves around the clock and manual quoting disappears.',
];
export const dynamic = 'force-static';

export async function GET(): Promise<Response> {
  const base = env.siteUrl;
  const caseLines = CASES.join('\n');
  // Product pages that wait for approval stay out until they are live.
  const shutters = getProductPage('roller-shutters-screens', 'en')
    ? `\n- 3D roller shutter and screen configurator for manufacturers, with a live demo: ${base}/en${productPath('roller-shutters-screens')}`
    : '';
  const wardrobes = getProductPage('fitted-wardrobes', 'en')
    ? `\n- 3D configurator for fitted wardrobes, for cabinet makers, with a live demo: ${base}/en${productPath('fitted-wardrobes')}`
    : '';
  // Research articles, listed once they are published (scheduled posts stay out).
  const research = isPostPublished('en', 'build-or-outsource-software-ai')
    ? `\n## Research\n- Build with AI yourself or outsource? A literature review of 21 sources (randomised trials, systematic reviews and twenty years of IT outsourcing research) on speed, security, maintenance and make or buy: ${base}/en/blog/build-or-outsource-software-ai\n`
    : '';

  const body = `# semanu

SEMANU (legal entity SEMANU BV, Kattendijkdok-Oostkaai 9 bus 201, 2000 Antwerpen, Belgium; company number 0828.291.116, VAT BE0828.291.116) is a digital partner for small and medium businesses across Europe. SEMANU builds 3D product configurators and custom business software, AI-first, including design, build, hosting and ongoing support. The website is ${base}.

## Services
- 3D product configurators: customers configure a product themselves, see it live in 3D and get an indicative price; output can feed production or ERP.
- Custom ERP: a client picks only the modules it needs, from CRM and quotes to planning, production and service. An existing accounting package keeps doing the bookkeeping.
- Custom business software: modular software that connects and automates processes (workflow automation, portals, CRM and dashboards, AI inside processes), scoped individually and agreed transparently up front.
- Pricing: the 3D configurator page and the custom ERP page each have a calculator that shows an indicative price; other software is quoted after a first conversation. A one-off amount, then either self-hosting without a monthly fee or hosting, SLA and maintenance by SEMANU. Software grows module by module. Clients own the custom software built for them and receive the source code. Every project gets a written quote; prices exclude VAT.
- Ownership and source code: the client becomes the owner of the software built for it and receives the full source code. It may host, maintain and modify the software, also with another developer, so it can always continue without SEMANU. The core engine and the reusable components SEMANU uses across projects stay with SEMANU: the client may use and modify them within its own software without limit but may not sell or distribute them as a separate product. The client owns its data and its own content.

## Proven work (business cases, see ${base}/en/references)
${caseLines}

## Key pages
- Home: ${base}/en
- 3D configurators: ${base}/en/services/3d-configurators
- 3D sofa configurator, with a live demo: ${base}/en/services/3d-configurators/sofa${shutters}${wardrobes}
- Business software: ${base}/en/services/business-software
- Custom ERP, with a price calculator per module: ${base}/en/services/custom-erp
- Client stories: ${base}/en/references
- Case Poortland (custom ERP for a gate manufacturer): ${base}/en/references/poortland
- FAQ: ${base}/en/faq
- Blog: ${base}/en/blog
- Contact: ${base}/en/contact

## Practical
- Languages: Dutch, English, German, French and Spanish, under /nl, /en, /de, /fr and /es.
- Founder and managing director: Tom de Vree. Clients speak directly with the person who builds and maintains their solution.
- Hosting in the EU (Hetzner, Germany/Finland).
- Contact: ${CONTACT_EMAIL} or ${PHONE_DISPLAY}.
${research}`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
