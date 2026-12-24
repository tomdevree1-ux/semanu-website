import { describe, expect, it } from 'vitest';
import { contactLeadSchema } from '@/lib/validation';
import { ERP_ICONS } from './erpIcons';
import { ERP_BUILDER_NL as copy, ERP_EXTRA_LENGTH, ERP_OWN_LENGTH, ERP_OWN_MAX, erpNote, erpPrice } from './erpBuilder';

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

  it('adds hosting and the shown price to the note', () => {
    const note = erpNote(copy, { crm: [] }, { users: '', make: '', software: '', extra: '', hosting: 'Wij regelen het zelf', price: '€2.500 - €3.800' });
    expect(note).toBe('Offerteaanvraag ERP op maat, gekozen modules (1)\n- CRM\n\nHosting en SLA: Wij regelen het zelf\nGetoonde richtprijs: €2.500 - €3.800');
  });

  it('prices medium and heavy modules and sharpens with the parts', () => {
    expect(erpPrice(copy.phases, {})).toBeNull();
    expect(erpPrice(copy.phases, { crm: [] })).toEqual({ low: 2500, high: 3800 });
    expect(erpPrice(copy.phases, { crm: [], quotes: [], invoicing: [] })).toEqual({ low: 9000, high: 13500 });
    // 2500 + 380 + 1140, spread 1.2
    expect(erpPrice(copy.phases, { crm: ['Leads en opvolging', 'Mails in het dossier'] })).toEqual({ low: 4000, high: 4800 });
    expect(erpPrice(copy.phases, { configurator: [], quotes: [] })!.low).toBe(10800);
    // Heavy parts are listed by position: Peppol and the CNC link are heavy, credit notes are not.
    expect(erpPrice(copy.phases, { invoicing: ['Peppol'] })!.low).toBe(3600);
    expect(erpPrice(copy.phases, { invoicing: ["Creditnota's"] })!.low).toBe(2900);
    expect(erpPrice(copy.phases, { production: ['Koppeling met CNC-machines'] })!.low).toBe(5100);
    // Everything together; the 16 modules before the split were 125,000 to 150,000 euro.
    expect(erpPrice(copy.phases, Object.fromEntries(modules.map((m) => [m.id, m.parts])))).toEqual({ low: 146500, high: 175800 });
    for (const m of modules) expect(erpPrice(copy.phases, { [m.id]: [] })!.low).toBeGreaterThanOrEqual(2500);
  });

  it('gives every module two included parts and at most ten in all, without doubles', () => {
    for (const m of modules) {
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
    const message = erpNote(copy, all, { users: 'Meer dan 50', make: 'Allebei', software: 'x'.repeat(200), hosting: 'SEMANU regelt het (€195 per maand)', price: '€100.000 - €150.000 eenmalig, exclusief btw', extra: 'x'.repeat(ERP_EXTRA_LENGTH) });
    const r = contactLeadSchema.safeParse({
      formType: 'contact', firstname: 'A', lastname: 'B', company: 'C', phone: '+32 3 000 00 00', email: 'a@example.com',
      message, interests: ['custom-erp'], consent: true, website: '',
    });
    expect(r.success).toBe(true);
  });

  it('counts and lists parts the visitor typed', () => {
    const own = { crm: ['Leads en opvolging', 'Beurscontacten'] };
    expect(erpPrice(copy.phases, own)!.low).toBe(3300); // 2500 + 2 x 380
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
