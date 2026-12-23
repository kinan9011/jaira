// What the Logbook page says of the list the server sends.

// One ticket off the board (GET /api/repos/{repo}/logbook). Place 'ref' is one
// rejected on its ref: it has no file here, so no Restore.
export interface Entry {
  id: string;
  handle: string;
  title: string;
  place: 'logbook' | 'archive' | 'ref';
  day: string; // YYYY-MM-DD, '' when nothing says it
  by: string;
  kind: string; // of a rejected one: wontfix, duplicate, obsolete
  why: string;
}

const pad = (n: number) => String(n).padStart(2, '0');
const local = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// The day is a local date; new Date('2026-01-01') would read it as UTC.
export function dayLabel(day: string, now = new Date()): string {
  if (!day) return 'No date';
  if (day === local(now)) return 'Today';
  if (day === local(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))) return 'Yesterday';
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
}

// The groups of the page, newest day first and '' (No date) last.
export function byDay(list: Entry[], now = new Date()): { day: string; label: string; rows: Entry[] }[] {
  const groups = new Map<string, Entry[]>();
  for (const e of list) groups.set(e.day, [...(groups.get(e.day) ?? []), e]);
  return [...groups]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([day, rows]) => ({ day, label: dayLabel(day, now), rows }));
}

export function how(e: Entry): string {
  const by = e.by ? ` by ${e.by}` : '';
  if (!e.kind) return e.place === 'archive' ? `Archived${by}` : `Done, filed${by}`;
  const head = e.kind === 'wontfix' ? `Rejected, won't fix,${by}` : `Rejected as ${e.kind}${by}`;
  return (e.why ? `${head}: ${e.why}` : head).replace(/,(?=$|:)/, '');
}
