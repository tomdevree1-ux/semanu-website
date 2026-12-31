// One file name for every pdf a client gets (Tom, 31 December 2026): who it comes from, what it
// is with its number, who it is for. Same as supabase/functions/_shared/doc-file-name.ts in semanu-ops.

const clean = (s: string): string =>
  s.replace(/\s*[·—–]\s*/g, ' - ').replace(/:\s*/g, ' ').replace(/[\\/*?"<>|\p{Cc}]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 90).replace(/[\s.-]+$/, '');

export function docFileName(doc: string, client: string, version = 1): string {
  return ['SEMANU', `${clean(doc)}${version > 1 ? ` v${version}` : ''}`, clean(client)].filter(Boolean).join(' - ') + '.pdf';
}
