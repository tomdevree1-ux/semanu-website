import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';

// .btn moves 1px while pressed. That transform pulls an overlay stretched over a card
// back to the button, so a click next to the button would do nothing.
it('keeps the click area of a stretched button while it is pressed', () => {
  const dir = path.join(process.cwd(), 'src/components');
  const files = fs.readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.tsx'));
  const stretched = files.flatMap((f) => (fs.readFileSync(path.join(dir, f), 'utf8').match(/"[^"]*\bbtn [^"]*after:inset-0[^"]*"/g) ?? []).map((c) => [f, c]));
  expect(stretched.length).toBeGreaterThan(0);
  for (const [file, classes] of stretched) expect(classes, file).toContain('active:!transform-none');
});
