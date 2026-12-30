import { describe, expect, it } from 'vitest';
import { shortHeading } from './shortHeading';

describe('chapter titles in the menu beside a blog', () => {
  it.each([
    ['Offerte of bestelling: wat past bij je product?', 'Offerte of bestelling'],
    ['Is jouw product geschikt? De beslisboom', 'Is jouw product geschikt?'],
    ['Configurateur : de la demande à la production', 'Configurateur'],
    ['AI: wat nu', 'AI: wat nu'],
    ['Zo begin je', 'Zo begin je'],
  ])('%s', (full, short) => expect(shortHeading(full)).toBe(short));
});
