import { describe, expect, it } from 'vitest';
import { contactLeadSchema } from '@/lib/validation';
import { ERP_ICONS } from './erpIcons';
import { ERP_BUILDER_NL as copy, erpNote, erpPrice, erpSuggestion } from './erpBuilder';

const modules = copy.phases.flatMap((p) => p.modules);

describe('ERP builder', () => {
  it('has 16 modules with unique ids; start and suggestions use existing ones', () => {
    const ids = modules.map((m) => m.id);
    expect(ids).toHaveLength(16);
    expect(new Set(ids).size).toBe(16);
    expect(Object.keys(ERP_ICONS).sort()).toEqual([...ids].sort());
    for (const id of ids) expect(ids).toContain(erpSuggestion({ [id]: [] }, id)!.to);
    expect(erpSuggestion(Object.fromEntries(ids.map((id) => [id, []])), 'crm')).toBeNull();
  });

  it('writes the selection as a readable note', () => {
    const note = erpNote(copy, { stock: ['Scannen'], crm: [] }, { users: '6 tot 20', make: '', software: ' Excel ', extra: ' Tekeningen op de telefoon. ' });
    expect(note).toBe(
      'Offerteaanvraag ERP op maat, gekozen modules (2)\n- CRM\n- Voorraad: Scannen\n\nAantal gebruikers: 6 tot 20\nHuidige software: Excel\n\nWat het systeem zeker moet kunnen:\nTekeningen op de telefoon.',
    );
  });

  it('adds hosting and the shown price to the note', () => {
    const note = erpNote(copy, { crm: [] }, { users: '', make: '', software: '', extra: '', hosting: 'Wij regelen het zelf', price: '€2.500 tot €3.800' });
    expect(note).toBe('Offerteaanvraag ERP op maat, gekozen modules (1)\n- CRM\n\nHosting en SLA: Wij regelen het zelf\nGetoonde richtprijs: €2.500 tot €3.800');
  });

  it('prices medium and heavy modules and sharpens with the parts', () => {
    expect(erpPrice(copy.phases, {})).toBeNull();
    expect(erpPrice(copy.phases, { crm: [] })).toEqual({ low: 2500, high: 3800 });
    expect(erpPrice(copy.phases, { crm: [], quotes: [], invoicing: [] })).toEqual({ low: 9000, high: 13500 });
    // 2500 + 285 + 760, spread 1.25
    expect(erpPrice(copy.phases, { crm: ['Leads en opvolging', 'Mails in het dossier'] })).toEqual({ low: 3500, high: 4400 });
    expect(erpPrice(copy.phases, { quotes: ['Productconfigurator'] })!.low).toBe(6500);
    // Heavy parts are listed by position: Peppol and the CNC link are heavy, credit notes are not.
    expect(erpPrice(copy.phases, { invoicing: ['Peppol'] })!.low).toBe(3300);
    expect(erpPrice(copy.phases, { invoicing: ["Creditnota's"] })!.low).toBe(2800);
    expect(erpPrice(copy.phases, { production: ['Koppeling met CNC-machines'] })!.low).toBe(4800);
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
    const message = erpNote(copy, all, { users: 'Meer dan 50', make: 'Allebei', software: 'x'.repeat(200), hosting: 'SEMANU regelt het (€195 per maand)', price: '€100.000 tot €150.000 eenmalig, exclusief btw', extra: 'x'.repeat(1500) });
    const r = contactLeadSchema.safeParse({
      formType: 'contact', firstname: 'A', lastname: 'B', company: 'C', phone: '+32 3 000 00 00', email: 'a@example.com',
      message, interests: ['custom-erp'], consent: true, website: '',
    });
    expect(r.success).toBe(true);
  });

  it('shortens the note when most parts are ticked', () => {
    const crm = modules.find((m) => m.id === 'crm')!;
    const none = { users: '', make: '', software: '', extra: '' };
    expect(erpNote(copy, { crm: crm.parts }, none)).toContain('- CRM: alle onderdelen');
    expect(erpNote(copy, { crm: crm.parts.slice(1) }, none)).toContain('- CRM: alles behalve Leads en opvolging');
  });
});
