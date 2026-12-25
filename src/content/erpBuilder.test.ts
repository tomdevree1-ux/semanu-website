import { describe, expect, it } from 'vitest';
import { contactLeadSchema } from '@/lib/validation';
import { ERP_ICONS } from './erpIcons';
import { CONFIGURATOR, ERP_BUILDER_NL as copy, ERP_EXTRA_LENGTH, ERP_OWN_LENGTH, ERP_OWN_MAX, erpNote, erpPrice } from './erpBuilder';
import { CONF_MAX, CONF_NOT_IN_ERP, CONF_PART_IDS, CONF_START, type ConfChoice } from './configuratorBuilder';

const fullConf: ConfChoice = { size: 'free', models: '', families: 1, products: 1, parts: CONF_PART_IDS.filter((p) => !CONF_NOT_IN_ERP.includes(p)), dealers: 5, languages: 0, integrations: 0 };
const modules = copy.phases.flatMap((p) => p.modules);

describe('ERP builder', () => {
  it('has 20 modules, five per phase, with unique ids and an icon each', () => {
    const ids = modules.map((m) => m.id);
    expect(ids).toHaveLength(20);
    for (const p of copy.phases) expect(p.modules).toHaveLength(5);
    expect(new Set(ids).size).toBe(20);
    expect(Object.keys(ERP_ICONS).sort()).toEqual([...ids].sort());
  });

  it('writes the selection as a readable note', () => {
    const note = erpNote(copy, { stock: ['Scannen'], crm: [] }, { users: '6 tot 20', make: '', software: ' Excel ', extra: ' Tekeningen op de telefoon. ' });
    expect(note).toBe(
      'Offerteaanvraag ERP op maat, gekozen modules (2)\n- CRM\n- Voorraad: Scannen\n\nAantal gebruikers: 6 tot 20\nHuidige software: Excel\n\nWat het systeem zeker moet kunnen:\nTekeningen op de telefoon.',
    );
  });

  it('writes the configurator answers and typed wishes in the note', () => {
    const note = erpNote(copy, { configurator: ['Eigen wens'] }, { users: '', make: '', software: '', extra: '' }, { ...CONF_START, size: 'fixed', models: 'no', parts: ['bom'] });
    expect(note).toContain('Configurator: Vaste afmetingen, 1 model in 1 productfamilie, GEEN 3D-modellen: prijs op aanvraag, Stuklijst, Eigen wens');
  });

  it('adds hosting and the shown price to the note', () => {
    const note = erpNote(copy, { crm: [] }, { users: '', make: '', software: '', extra: '', hosting: 'Wij regelen het zelf', price: '€3.000' });
    expect(note).toBe('Offerteaanvraag ERP op maat, gekozen modules (1)\n- CRM\n\nHosting en SLA: Wij regelen het zelf\nGetoonde richtprijs: €3.000');
  });

  it('prices medium and heavy modules and sharpens with the parts', () => {
    expect(erpPrice(copy.phases, {})).toBeNull();
    expect(erpPrice(copy.phases, { crm: [] })).toBe(3000);
    expect(erpPrice(copy.phases, { crm: [], quotes: [], invoicing: [] })).toBe(10800);
    // (2500 + 380 + 1140) x 1.2
    expect(erpPrice(copy.phases, { crm: ['Leads en opvolging', 'Mails in het dossier'] })).toBe(4800);
    expect(erpPrice(copy.phases, { configurator: [], quotes: [] })).toBe(6300); // 1500 without the margin + 4000 x 1.2
    // Heavy parts are listed by position: Peppol and the CNC link are heavy, credit notes are not.
    expect(erpPrice(copy.phases, { invoicing: ['Peppol'] })).toBe(4400);
    expect(erpPrice(copy.phases, { invoicing: ["Creditnota's"] })).toBe(3500);
    expect(erpPrice(copy.phases, { production: ['Koppeling met CNC-machines'] })).toBe(6200);
    // Everything together, 20 modules, the configurator with free sizes and every part.
    expect(erpPrice(copy.phases, Object.fromEntries(modules.map((m) => [m.id, m.parts])), fullConf)).toBe(192300);
    // A part never makes the price drop.
    for (const m of modules.filter((x) => x.id !== CONFIGURATOR)) {
      const base = erpPrice(copy.phases, { [m.id]: [] })!;
      expect(base).toBeGreaterThanOrEqual(3000);
      expect(erpPrice(copy.phases, { [m.id]: [m.parts[0]] })!).toBeGreaterThan(base);
    }
  });

  it('gives every module two included parts and at most ten in all, without doubles', () => {
    // The configurator has its own questions (configuratorBuilder.test.ts).
    for (const m of modules.filter((x) => x.id !== CONFIGURATOR)) {
      const all = [...m.included, ...m.parts];
      expect(m.included).toHaveLength(2);
      expect(all.length).toBeLessThanOrEqual(10);
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it('fits in the form limit at its longest: half of the parts ticked everywhere', () => {
    const all = Object.fromEntries(modules.map((m) => [m.id, [...m.parts].sort((a, b) => b.length - a.length).slice(0, Math.floor(m.parts.length / 2))]));
    // Plus the most a visitor can type himself, spread over the modules.
    for (const m of modules.slice(0, ERP_OWN_MAX)) all[m.id].push(m.id.padEnd(ERP_OWN_LENGTH, 'y'));
    const message = erpNote(copy, all, { users: 'Meer dan 50', make: 'Allebei', software: 'x'.repeat(200), hosting: 'SEMANU regelt het (€195 per maand)', price: '€150.000 eenmalig, exclusief btw', extra: 'x'.repeat(ERP_EXTRA_LENGTH) }, { ...fullConf, families: CONF_MAX.families, products: CONF_MAX.products, languages: CONF_MAX.languages });
    const r = contactLeadSchema.safeParse({
      formType: 'contact', firstname: 'A', lastname: 'B', company: 'C', phone: '+32 3 000 00 00', email: 'a@example.com',
      message, interests: ['custom-erp'], consent: true, website: '',
    });
    expect(r.success).toBe(true);
  });

  it('counts and lists parts the visitor typed', () => {
    const own = { crm: ['Leads en opvolging', 'Beurscontacten'] };
    expect(erpPrice(copy.phases, own)).toBe(3900); // (2500 + 2 x 380) x 1.2
    expect(erpNote(copy, own, { users: '', make: '', software: '', extra: '' })).toBe(
      'Offerteaanvraag ERP op maat, gekozen modules (1)\n- CRM: Leads en opvolging\n\nZelf toegevoegd:\n- CRM: Beurscontacten',
    );
  });

  it('shortens the note when most parts are ticked', () => {
    const crm = modules.find((m) => m.id === 'crm')!;
    const none = { users: '', make: '', software: '', extra: '' };
    expect(erpNote(copy, { crm: crm.parts }, none)).toContain('- CRM: alle onderdelen');
    expect(erpNote(copy, { crm: crm.parts.slice(1) }, none)).toContain('- CRM: alles behalve Leads en opvolging');
  });
});
