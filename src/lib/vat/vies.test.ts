// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatVat, lookupVat, parseVat, parseViesAddress, resetVat } from './vies';

const answer = (body: unknown, status = 200) => vi.fn(async () => new Response(JSON.stringify(body), { status }));
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  resetVat();
});

describe('VAT number', () => {
  it('reads the ways people write it', () => {
    for (const s of ['BE0828291116', 'be 0828.291.116', '0828.291.116', '828291116']) expect(parseVat(s)).toEqual({ country: 'BE', number: '0828291116', eu: true });
    expect(parseVat('NL 8621.23.456.B01')).toMatchObject({ country: 'NL', number: '862123456B01' });
    expect(parseVat('GR123456789')).toMatchObject({ country: 'EL' });
    expect(parseVat('CHE-123.456.789 MWST')).toMatchObject({ country: 'CH', eu: false });
  });
  it('refuses what cannot be one', () => {
    for (const s of ['', 'hello', 'BE123', 'XX123456789', 'BE9828291116']) expect(parseVat(s)).toBeNull();
  });
  it('prints it the local way', () => {
    expect(formatVat('BE', '0828291116')).toBe('BE 0828.291.116');
    expect(formatVat('CH', '123456789MWST')).toBe('CHE-123.456.789');
    expect(formatVat('DE', '811569869')).toBe('DE811569869');
  });
});

describe('address from VIES', () => {
  it('splits what the member states send', () => {
    expect(parseViesAddress('Kattendijkdok-Oostkaai 9/201\n2000 Antwerpen')).toEqual({ street: 'Kattendijkdok-Oostkaai 9/201', postcode: '2000', city: 'Antwerpen' });
    expect(parseViesAddress('\nKEIZERSGRACHT 00123\n1015CJ AMSTERDAM\n')).toEqual({ street: 'Keizersgracht 123', postcode: '1015 CJ', city: 'Amsterdam' });
    expect(parseViesAddress('12 RUE DE LA PAIX\n75002 PARIS')).toEqual({ street: '12 Rue De La Paix', postcode: '75002', city: 'Paris' });
    expect(parseViesAddress('')).toEqual({ street: '', postcode: '', city: '' });
  });
});

describe('every outcome has a way on', () => {
  it('found', async () => {
    vi.stubGlobal('fetch', answer({ isValid: true, userError: 'VALID', name: 'BV SEMANU', address: 'Kattendijkdok-Oostkaai 9/201\n2000 Antwerpen' }));
    expect(await lookupVat('0828.291.116')).toEqual({ status: 'valid', vat: 'BE 0828.291.116', country: 'BE', name: 'BV SEMANU', street: 'Kattendijkdok-Oostkaai 9/201', postcode: '2000', city: 'Antwerpen' });
  });
  it('valid without an address, as in Germany', async () => {
    vi.stubGlobal('fetch', answer({ isValid: true, userError: 'VALID', name: '---', address: '---' }));
    expect(await lookupVat('DE811569869')).toMatchObject({ status: 'valid', name: '', street: '', city: '' });
  });
  it('not registered', async () => {
    vi.stubGlobal('fetch', answer({ isValid: false, userError: 'INVALID' }));
    expect(await lookupVat('BE0123456789')).toMatchObject({ status: 'not_found' });
  });
  it('a member state that is down is not "not found", after six tries', async () => {
    vi.useFakeTimers();
    const down = answer({ isValid: false, userError: 'MS_UNAVAILABLE' });
    vi.stubGlobal('fetch', down);
    const result = lookupVat('BE0828291116');
    await vi.runAllTimersAsync();
    expect(await result).toMatchObject({ status: 'unavailable', vat: 'BE 0828.291.116' });
    expect(down).toHaveBeenCalledTimes(6);
  });
  it('gives up when the time is over', async () => {
    const down = answer({ isValid: false, userError: 'MS_MAX_CONCURRENT_REQ' });
    vi.stubGlobal('fetch', down);
    expect(await lookupVat('BE0828291116', 700)).toMatchObject({ status: 'unavailable' });
    expect(down).toHaveBeenCalledTimes(1);
  });
  it('busy or down at first, a later try answers and is remembered', async () => {
    vi.useFakeTimers();
    const replies = [() => { throw new Error('timeout'); }, () => ({ isValid: false, userError: 'MS_MAX_CONCURRENT_REQ' }), () => ({ isValid: true, name: 'X', address: 'A 1\n2000 Antwerpen' })];
    let n = 0;
    const f = vi.fn(async () => new Response(JSON.stringify(replies[n++]())));
    vi.stubGlobal('fetch', f);
    const result = lookupVat('BE0828291116');
    await vi.runAllTimersAsync();
    expect(await result).toMatchObject({ status: 'valid', city: 'Antwerpen' });
    expect(await lookupVat('0828.291.116')).toMatchObject({ status: 'valid', city: 'Antwerpen' });
    expect(f).toHaveBeenCalledTimes(3);
  });
  it('outside the EU and nonsense ask nobody', async () => {
    const f = answer({});
    vi.stubGlobal('fetch', f);
    expect(await lookupVat('CHE123456789')).toMatchObject({ status: 'outside_eu', country: 'CH' });
    expect(await lookupVat('hello')).toMatchObject({ status: 'malformed' });
    expect(f).not.toHaveBeenCalled();
  });
});
