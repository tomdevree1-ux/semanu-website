/** Two articles at a time: the pair that begins at `start`, going round the list. */
export const SHOWN = 2;
export const pick = (count: number, start: number): number[] =>
  Array.from({ length: Math.min(SHOWN, count) }, (_, i) => (start + i) % count);
export const nextStart = (count: number, start: number): number => (count > SHOWN ? (start + SHOWN) % count : 0);
