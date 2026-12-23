import type { BoardData, BoardLane, BoardTicket } from './types';

export interface Card {
  // Unique on the board: a ticket can be on it and in the logbook at once.
  key: string;
  ticket: BoardTicket;
  // A logbook card: read-only, drawn with the day it was filed.
  filed: boolean;
}

interface Column {
  lane: BoardLane;
  title: string;
  cards: Card[];
  // What is on the board; the logbook cards below it are history and not counted.
  count: number;
  // Empty lanes are thin strips unless the reader widened them (key z).
  thin: boolean;
}

// What is shown of the board: the filter's answer (card.hidden), and with
// needsMe only what waits for a person - a person's lane or an open question.
export interface Shown {
  needsMe?: boolean;
  open?: string; // the ticket in the panel, for stepping from it
}

// The one rule for "waits for a person": the h key, and the count beside Board.
const waitsForPerson = (lane: BoardLane, t: BoardTicket) => lane.kind === 'human' || !!t.question;

// The count ignores the text filter and the logbook. Nothing while the board
// loads (no data yet) and for a broken repository.
export const needsMe = (d: Pick<BoardData, 'lanes' | 'tickets'> | null, broken = false): number =>
  !d || broken ? 0 : d.lanes.reduce((n, lane) => n + (d.tickets?.[lane.id] ?? []).filter((t) => waitsForPerson(lane, t)).length, 0);

// The lanes of the board as columns, in order. The logbook goes under the
// terminal lane; a ticket whose lane the board lacks is never dropped: the
// server adds a trailing unknown lane for it, drawn as '? <lane>'.
export function columns(d: Pick<BoardData, 'lanes' | 'tickets' | 'logbook'>, widen = false, show: Shown = {}): Column[] {
  const terminal = d.lanes.find((l) => l.kind === 'terminal')?.id;
  return d.lanes.map((lane) => {
    const shown = (t: BoardTicket) =>
      t.id === show.open || (!t.card?.hidden && (!show.needsMe || waitsForPerson(lane, t)));
    const own = (d.tickets?.[lane.id] ?? []).filter(shown);
    const cards: Card[] = own.map((ticket) => ({ key: ticket.id, ticket, filed: false }));
    if (lane.id === terminal) {
      for (const ticket of (d.logbook ?? []).filter(shown)) cards.push({ key: `log:${ticket.id}`, ticket, filed: true });
    }
    return {
      lane,
      title: lane.unknown ? `? ${lane.name}` : lane.name,
      cards,
      count: own.length,
      thin: !widen && cards.length === 0,
    };
  });
}

// The board the b key goes to: the next in the list, the first after the
// last. The list leads with "default", which the address spells ''.
export function nextBoard(boards: string[], current: string): string {
  if (boards.length < 2) return current === 'default' ? '' : current;
  const at = boards.indexOf(current === '' ? 'default' : current);
  const next = boards[(at + 1) % boards.length];
  return next === 'default' ? '' : next;
}
