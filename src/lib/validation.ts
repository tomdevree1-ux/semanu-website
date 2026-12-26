import { z } from 'zod';
import { estimateSchema } from '@/lib/pricing/request';
import { choicesSchema } from '@/lib/quote/input';

/**
 * Shared validation for the public lead forms. Used both server-side (the
 * /api/leads route) and client-side (form components) so messages stay
 * consistent. The contact form is forwarded server side to the SEMANU edge
 * function submit-contact, which creates company + person + card on the leads board.
 *
 * `website` is the honeypot.
 */

/** Service ids a visitor can tick on the contact form (internal service ids). */
export const CONTACT_INTERESTS = [
  'marketing-automation',
  'business-systems',
  '3d-configurators',
  'ai-native',
  'custom-erp',
  'not-sure',
] as const;
export type ContactInterest = (typeof CONTACT_INTERESTS)[number];

/** Correspondence languages the SEMANU back end supports. */
export const CONTACT_LANGS = ['nl', 'en', 'de', 'fr'] as const;

const attribution = {
  sourceLocale: z.enum(['de', 'fr', 'en', 'es', 'nl']).optional(),
  // Last-touch marketing attribution (optional; captured client-side from the URL).
  utmSource: z.string().trim().max(200).optional(),
  utmMedium: z.string().trim().max(200).optional(),
  utmCampaign: z.string().trim().max(200).optional(),
  utmTerm: z.string().trim().max(200).optional(),
  utmContent: z.string().trim().max(200).optional(),
  gclid: z.string().trim().max(400).optional(),
  referrer: z.string().trim().max(500).optional(),
  pagePath: z.string().trim().max(300).optional(),
  turnstileToken: z.string().optional(),
  /** Epoch ms when the form was rendered (time trap in submit-contact). */
  renderedAt: z.number().int().nonnegative().optional(),
};

export const contactLeadSchema = z.object({
  formType: z.literal('contact'),
  firstname: z.string().trim().min(1, 'required').max(100),
  lastname: z.string().trim().min(1, 'required').max(100),
  email: z.string().trim().min(1, 'required').email('email').max(200),
  company: z.string().trim().min(1, 'required').max(150),
  phone: z
    .string()
    .trim()
    .min(1, 'required')
    .max(50)
    .regex(/^[0-9+().\/\s-]{6,}$/, 'invalid'),
  message: z.string().trim().min(1, 'required').max(4000),
  lang: z.enum(CONTACT_LANGS).default('nl'),
  // Which services the enquiry is about (multi-select on the contact form / ?interest=).
  interests: z.array(z.enum(CONTACT_INTERESTS)).max(CONTACT_INTERESTS.length).optional(),
  /** Choices from a price builder; /api/leads turns them into the price lines of the note. */
  estimate: estimateSchema.optional(),
  /** The same choices in full, for the indicative quote we mail back. */
  quote: choicesSchema.optional(),
  vat: z.string().trim().max(24).optional(),
  street: z.string().trim().max(120).optional(),
  postalCode: z.string().trim().max(12).optional(),
  city: z.string().trim().max(80).optional(),
  country: z.string().regex(/^([A-Z]{2})?$/).optional(),
  /** Wishes without a price yet; OPS marks them on the card until they are analysed. */
  onRequest: z.array(z.string().trim().min(1).max(120)).max(20).optional(),
  consent: z.literal(true, { errorMap: () => ({ message: 'consent_required' }) }),
  website: z.string().max(0).optional(), // honeypot: must be empty
  ...attribution,
});

/** The only public lead form today is the contact form. */
export const leadSchema = contactLeadSchema;

export type ContactLeadInput = z.infer<typeof contactLeadSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
