// How long a toast has left after ms more. Pure.
// held: the pointer or the focus is on it. blocked: a modal dialog is open, so
// nobody can press it or hear it.
export function countdown(left: number, ms: number, { held, blocked }: { held?: boolean; blocked?: boolean }): number {
  if (held) return Math.max(left, 3000);
  return blocked ? left : Math.max(0, left - ms);
}
