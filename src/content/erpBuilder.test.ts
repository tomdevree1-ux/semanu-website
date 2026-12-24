import { describe, expect, it } from 'vitest';
import { contactLeadSchema } from '@/lib/validation';
import { ERP_BUILDER_NL as copy, erpNote, erpSuggestion } from './erpBuilder';

const modules = copy.phases.flatMap((p) => p.modules);

describe('ERP builder', () => {
  it('has 16 modules with unique ids; presets, steps and suggestions use existing ones', () => {
    const ids = modules.map((m) => m.id);
    expect(ids).toHaveLength(16);
    expect(new Set(ids).size).toBe(16);
    for (const id of [...copy.presets.flatMap((p) => p.modules), ...copy.orderSteps.map((o) => o.module)]) expect(ids).toContain(id);
    expect(copy.presets.at(-1)!.modules).toHaveLength(16);
    for (const id of ids) expect(ids).toContain(erpSuggestion({ [id]: [] }, id)!.to);
    expect(erpSuggestion(Object.fromEntries(ids.map((id) => [id, []])), 'crm')).toBeNull();
  });

  it('writes the selection as a readable note', () => {
    const note = erpNote(copy, { stock: ['Scannen'], crm: [] }, { users: '6 tot 20', make: '', software: ' Excel ', extra: ' Tekeningen op de telefoon. ' });
    expect(note).toBe(
      'Offerteaanvraag ERP op maat, gekozen modules (2)\n- CRM\n- Voorraad: Scannen\n\nAantal gebruikers: 6 tot 20\nHuidige software: Excel\n\nWat het systeem zeker moet kunnen:\nTekeningen op de telefoon.',
    );
  });

  it('fits in the form limit when everything is ticked', () => {
    const all = Object.fromEntries(modules.map((m) => [m.id, m.parts]));
    const message = erpNote(copy, all, { users: 'Meer dan 50', make: 'Allebei', software: 'x'.repeat(200), extra: 'x'.repeat(1500) });
    const r = contactLeadSchema.safeParse({
      formType: 'contact', firstname: 'A', lastname: 'B', company: 'C', phone: '+32 3 000 00 00', email: 'a@example.com',
      message, interests: ['custom-erp'], consent: true, website: '',
    });
    expect(r.success).toBe(true);
  });
});
