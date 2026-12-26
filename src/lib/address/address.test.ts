// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/address/route';
import { resetRateLimits } from '@/lib/security/memory-ratelimit';
import { placesOf } from './places';
import { pickStreets, streetsLike } from './streets';

const street = (name: string, postcode: string, city: string, countrycode = 'BE') => ({ properties: { name, postcode, city, countrycode } });
const ask = (body: unknown) => POST(new NextRequest('http://localhost/api/address', { method: 'POST', headers: { 'X-Real-IP': '203.0.113.9' }, body: JSON.stringify(body) }));

beforeEach(resetRateLimits);
afterEach(() => vi.unstubAllGlobals());

describe('places of a postcode', () => {
  it('knows the city, in Dutch where Belgium has two names', () => {
    expect(placesOf('BE', '2000')).toEqual(['Antwerpen']);
    expect(placesOf('BE', '1000')).toEqual(['Brussel']);
    expect(placesOf('BE', '1000', 'fr')).toEqual(['Bruxelles']);
    expect(placesOf('NL', '1271 AB')).toEqual(['Huizen']);
    expect(placesOf('CH', '3000')).toEqual(['Bern']);
    expect(placesOf('SE', '114 55')).toEqual(['Stockholm']);
    expect(placesOf('LU', 'L-1234')).toEqual(['Luxembourg']);
  });
  it('is empty for an unknown postcode or country', () => {
    expect(placesOf('BE', '0001')).toEqual([]);
    expect(placesOf('US', '90210')).toEqual([]);
    expect(placesOf('../x', '2000')).toEqual([]);
  });
});

describe('street suggestions', () => {
  const found = [street('Kattendijkbrug', '2000', 'Antwerpen'), street('Kattendijkdok-Oostkaai', '2000', 'Antwerpen'), street('Kattendijkdok-Oostkaai', '2000', 'Antwerpen'), street('Kattendijk', '2300', 'Turnhout'), street('Kattendijke', '4474', 'Kattendijke', 'NL')];
  it('keeps to the country and the postcode, each street once', () => {
    expect(pickStreets(found, 'BE', '2000', '').map((s) => s.street)).toEqual(['Kattendijkbrug', 'Kattendijkdok-Oostkaai']);
    expect(pickStreets(found, 'BE', '', 'turnhout').map((s) => s.street)).toEqual(['Kattendijk']);
    expect(pickStreets(found, 'BE', '', '')).toHaveLength(3);
  });
  it('asks nothing under three letters and never throws', async () => {
    const fetchMock = vi.fn(async () => { throw new Error('down'); });
    vi.stubGlobal('fetch', fetchMock);
    expect(await streetsLike('BE', 'Ka 12')).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await streetsLike('BE', 'Kattendijk', '2000')).toEqual([]);
  });
});

describe('/api/address', () => {
  it('answers places and refuses nonsense', async () => {
    expect(await (await ask({ country: 'BE', postcode: '9000' })).json()).toEqual({ places: ['Gent'] });
    expect((await ask({ country: 'Belgium' })).status).toBe(422);
  });
  it('stops a script', async () => {
    let status = 200;
    for (let i = 0; i < 121; i++) status = (await ask({ country: 'BE', postcode: '9000' })).status;
    expect(status).toBe(429);
  });
});
