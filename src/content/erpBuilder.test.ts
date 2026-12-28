import { describe, expect, it } from 'vitest';
import { contactLeadSchema } from '@/lib/validation';
import { ERP_ICONS } from './erpIcons';
import { CONFIGURATOR, ERP_BUILDER_NL as copy, ERP_EXTRA_LENGTH, ERP_OWN_LENGTH, ERP_OWN_MAX, erpNote, erpOnRequest, modulesWithoutPart } from './erpBuilder';
import { CONF_MAX, CONF_OWN_LENGTH, CONF_OWN_MAX, CONF_NOT_IN_ERP, CONF_PART_IDS, CONF_START, type ConfChoice } from './configuratorBuilder';

const fullConf: ConfChoice = { size: 'free', models: '', families: 1, parts: CONF_PART_IDS.filter((p) => !CONF_NOT_IN_ERP.includes(p)), own: Array.from({ length: CONF_OWN_MAX }, () => ({ group: 'documents' as const, text: 'y'.repeat(CONF_OWN_LENGTH) })), dealers: 5, languages: 0, integrations: 0 };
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
    const note = erpNote(copy, { stock: ['Scannen'], crm: [] }, { users: '6 tot 20', software: ' Excel ', extra: ' Tekeningen op de telefoon. ' });
    expect(note).toBe(
      'Offerteaanvraag ERP op maat, gekozen modules (2)\n- CRM\n- Voorraad: Scannen\n\nAantal medewerkers: 6 tot 20\nHuidige software: Excel\n\nWat het systeem zeker moet kunnen:\nTekeningen op de telefoon.',
    );
  });

  it('writes the configurator answers and typed wishes in the note', () => {
    const note = erpNote(copy, { configurator: ['Eigen wens'] }, { users: '', software: '', extra: '' }, { ...CONF_START, size: 'fixed', models: 'no', parts: ['bom'] });
    expect(note).toContain('Configurator: Vaste afmetingen, 1 productfamilie, GEEN 3D-modellen: prijs op aanvraag, Stuklijst, Eigen wens');
  });

  it('adds the hosting choice to the note', () => {
    const note = erpNote(copy, { crm: [] }, { users: '', software: '', extra: '', hosting: 'Wij regelen het zelf' });
    expect(note).toBe('Offerteaanvraag ERP op maat, gekozen modules (1)\n- CRM\n\nHosting en SLA: Wij regelen het zelf');
  });

  it('gives every module at most nine parts, without doubles', () => {
    // The configurator has its own questions (configuratorBuilder.test.ts).
    for (const m of modules.filter((x) => x.id !== CONFIGURATOR)) {
      expect(m.parts.length).toBeLessThanOrEqual(9);
      expect(new Set(m.parts).size).toBe(m.parts.length);
    }
  });

  it('fits in the form limit at its longest: half of the parts ticked everywhere', () => {
    const all = Object.fromEntries(modules.map((m) => [m.id, [...m.parts].sort((a, b) => b.length - a.length).slice(0, Math.floor(m.parts.length / 2))]));
    // Plus the most a visitor can type himself, spread over the modules.
    for (const m of modules.slice(0, ERP_OWN_MAX)) all[m.id].push(m.id.padEnd(ERP_OWN_LENGTH, 'y'));
    const message = erpNote(copy, all, { users: 'Meer dan 50', software: 'x'.repeat(200), hosting: 'SEMANU regelt het', extra: 'x'.repeat(ERP_EXTRA_LENGTH) }, { ...fullConf, families: CONF_MAX.families, languages: CONF_MAX.languages });
    const r = contactLeadSchema.safeParse({
      formType: 'contact', firstname: 'A', lastname: 'B', company: 'C', phone: '+32 3 000 00 00', email: 'a@example.com',
      message, interests: ['custom-erp'], consent: true, website: '',
    });
    expect(r.success).toBe(true);
  });

  it('counts and lists parts the visitor typed', () => {
    const own = { crm: ['Leads en opvolging', 'Beurscontacten'] };
    expect(erpNote(copy, own, { users: '', software: '', extra: '' })).toBe(
      'Offerteaanvraag ERP op maat, gekozen modules (1)\n- CRM: Leads en opvolging\n\nLET OP, eigen opties: eerst analyseren, prijs op aanvraag (niet in de richtprijs):\n- CRM: Beurscontacten',
    );
  });

  it('lists what has no price yet, for the mark in OPS', () => {
    const conf: ConfChoice = { ...CONF_START, size: 'fixed', models: 'no' };
    expect(erpOnRequest(modules, { crm: ['Leads en opvolging', 'Beurscontacten'], configurator: ['AR-bril'] }, conf)).toEqual(['CRM: Beurscontacten', 'Configurator: AR-bril', '3D-modellen maken voor de configurator']);
    expect(erpOnRequest(modules, { crm: ['Leads en opvolging'] }, conf)).toEqual([]);
  });

  it('asks no part of a module with one price, and quotes reporting separately', () => {
    const chosen = { invoicing: [], reporting: [] };
    expect(modulesWithoutPart(modules, chosen, CONF_START)).toEqual([]);
    expect(erpOnRequest(modules, chosen, CONF_START)).toEqual(['Rapportage']);
    expect(erpNote(copy, chosen, { users: '', software: '', extra: '' })).toContain('- Facturatie\n- Rapportage (prijs op aanvraag)');
  });

  it('counts and lists what was typed in the configurator', () => {
    const conf: ConfChoice = { ...CONF_START, size: 'fixed', own: [{ group: 'plans', text: 'Brandplan' }] };
    expect(modulesWithoutPart(modules, { configurator: [] }, conf)).toEqual([]);
    expect(erpOnRequest(modules, { configurator: [] }, conf)).toEqual(['Configurator, plannen: Brandplan']);
  });

  it('shortens the note when most parts are ticked', () => {
    const crm = modules.find((m) => m.id === 'crm')!;
    const none = { users: '', software: '', extra: '' };
    expect(erpNote(copy, { crm: crm.parts }, none)).toContain('- CRM: alle onderdelen');
    expect(erpNote(copy, { crm: crm.parts.slice(1) }, none)).toContain('- CRM: alles behalve Leads en opvolging');
  });
});

describe('modulesWithoutPart', () => {
  it('names the chosen modules without a part', () => {
    expect(modulesWithoutPart(modules, { crm: [], stock: ['Scannen'], quotes: ['Eigen wens'] }, CONF_START)).toEqual(['crm']);
  });

  it('counts what is already in the configurator, and says so in the note', () => {
    const conf: ConfChoice = { ...CONF_START, size: 'fixed', parts: ['cutlist'] };
    const chosen = { configurator: [], documents: [], quotes: [], drawings: [] };
    expect(modulesWithoutPart(modules, chosen, conf)).toEqual(['drawings']);
    expect(modulesWithoutPart(modules, chosen, CONF_START)).toEqual(['configurator', 'quotes', 'documents', 'drawings']);
    const note = erpNote(copy, { ...chosen, documents: ['Zaaglijst', 'Picklijst'] }, { users: '', software: '', extra: '' }, conf);
    expect(note).toContain('- Documenten: Picklijst (zie ook de configurator)');
  });

  it('counts the own parts of the configurator, except those an ERP does not show', () => {
    expect(modulesWithoutPart(modules, { configurator: [] }, CONF_START)).toEqual(['configurator']);
    expect(modulesWithoutPart(modules, { configurator: [] }, { ...CONF_START, size: 'fixed', parts: ['admin'] })).toEqual(['configurator']);
    expect(modulesWithoutPart(modules, { configurator: [] }, { ...CONF_START, size: 'fixed', parts: ['bom'] })).toEqual([]);
    expect(modulesWithoutPart(modules, { configurator: ['Eigen wens'] }, { ...CONF_START, size: 'fixed' })).toEqual([]);
  });
});
