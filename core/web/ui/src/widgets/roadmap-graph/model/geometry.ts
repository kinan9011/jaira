import type { Arrow, Bubble, Grid } from '@/entities/milestone';

// The roadmap picture, left to right. The server arranges the milestones on a
// grid (milestone.Layout, which the terminal's L view reads as well); everything
// here only maps grid cells to pixels, so the two cannot draw different graphs.
// The page swaps the axes: a row (depth) is x, a column (branch) is y. The
// server's slot names keep their meaning, so its "below" (successor) is drawn
// to the right and its "right" (sibling) below. All of it is pure.
export const BW = 208; // a milestone's box
export const BH = 110;
export const CELL_X = 256; // a step in depth: the box and the arrow's gap
export const CELL_Y = 154; // a branch: the box and the room under it
export const LANE_GAP = 20; // extra room between swimlanes
export const PAD_X = 24; // room for an arrow that enters a first box from the left
export const PAD_Y = 8;
export const NEXT = { w: 84, h: 36 }; // the successor [+], "Next"
export const SIBLING = { w: 36, h: 28 }; // the sibling [+], icon only
export const FAR = { w: 148, h: 36 }; // "New swimlane"
export const FILL_CELLS = 14; // the terminal's bubble is 14 cells wide inside its border

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Pictured {
  width: number;
  height: number;
  boxes: Record<string, Box>; // a bubble's, by milestone id
  far: Box; // where the far [+] stands
  lines: number[]; // the y of the line between two swimlanes
}

const nextBox = (at: Box): Box => ({ x: at.x + at.w + 16, y: at.y + (at.h - NEXT.h) / 2, ...NEXT });

export function picture(grid: Grid): Pictured {
  const boxes: Record<string, Box> = {};
  const far: Box = { x: PAD_X, y: 0, ...FAR };
  let cols = 0;
  let right = far.x + far.w;
  for (const l of grid.lanes) cols = Math.max(cols, l.col + l.width);
  for (const b of grid.bubbles) {
    const at = { x: PAD_X + b.row * CELL_X, y: PAD_Y + b.col * CELL_Y + b.lane * LANE_GAP, w: BW, h: BH };
    boxes[b.id] = at;
    const next = nextBox(at);
    right = Math.max(right, next.x + next.w);
  }
  far.y = PAD_Y + cols * CELL_Y + grid.lanes.length * LANE_GAP;
  const lines = grid.lanes.slice(0, -1).map((l, i) => PAD_Y + (l.col + l.width) * CELL_Y + i * LANE_GAP + LANE_GAP / 2);
  return { width: right + PAD_X, height: far.y + far.h + PAD_Y, boxes, far, lines };
}

// What the cursor rests on: a bubble, or one of the [+] targets. A [+] is named
// after the bubble it belongs to, so it survives a reload as the bubble does.
export type Kind = 'bubble' | 'right' | 'below' | 'far';
export interface Target {
  kind: Kind;
  id: string; // the bubble, or the bubble a [+] belongs to; '' for the far one
}
export interface Placed {
  target: Target;
  box: Box;
}

const hasChild = (grid: Grid, id: string) => grid.bubbles.some((b) => b.parent === id);
const bubbleOf = (grid: Grid, id: string): Bubble | undefined => grid.bubbles.find((b) => b.id === id);

// The cursor on something that exists: a bubble taken off elsewhere hands it to
// the first bubble (or the far [+] of an empty roadmap), and a [+] its bubble
// no longer offers hands it back to the bubble.
export function settle(grid: Grid, sel: Target | null): Target {
  if (sel?.kind === 'far') return sel;
  const b = sel && bubbleOf(grid, sel.id);
  if (!sel || !b) return grid.bubbles.length ? { kind: 'bubble', id: grid.bubbles[0].id } : { kind: 'far', id: '' };
  if ((sel.kind === 'right' && b.parent === '') || (sel.kind === 'below' && hasChild(grid, b.id))) {
    return { kind: 'bubble', id: b.id };
  }
  return sel;
}

// Every target the cursor can reach. A milestone without successors offers
// "Next" to its right (a further successor is a sibling of the children). Only
// the selected one offers a sibling [+] under it, and only when it has a parent:
// a sibling of a swimlane top is a swimlane of its own, which the far [+] makes.
export function targets(grid: Grid, p: Pictured, sel: Target | null): Placed[] {
  const out: Placed[] = grid.bubbles.map((b) => ({ target: { kind: 'bubble', id: b.id }, box: p.boxes[b.id] }));
  for (const b of grid.bubbles) {
    if (!hasChild(grid, b.id)) out.push({ target: { kind: 'below', id: b.id }, box: nextBox(p.boxes[b.id]) });
  }
  const owner = sel && sel.kind !== 'far' ? bubbleOf(grid, sel.id) : undefined;
  if (owner && owner.parent !== '') {
    const at = p.boxes[owner.id];
    out.push({
      target: { kind: 'right', id: owner.id },
      box: { x: at.x + (BW - SIBLING.w) / 2, y: at.y + BH + 8, ...SIBLING },
    });
  }
  out.push({ target: { kind: 'far', id: '' }, box: p.far });
  return out;
}

// The one name of a target for the DOM: the graph writes it on the element, the
// page looks the selected element up by it, so focus and selection are one cursor.
export const targetKey = (t: Target) => `${t.kind}:${t.id}`;

export const same = (a: Target | null, b: Target | null) => !!a && !!b && a.kind === b.kind && a.id === b.id;

export type Dir = 'left' | 'right' | 'up' | 'down';

// The nearest target in a direction: of those whose centre lies that way, the
// one closest along it, the distance across counting double, so down reaches
// what is under the cursor before what is merely lower somewhere else.
// Distances are in grid steps, a column and a row weighing the same. A target
// counts only when it lies wholly past the cursor's edge that way: the centre of
// a wider one under the cursor is off to the side without being left or right.
export function step(list: Placed[], from: Target, dir: Dir): Target {
  const cur = list.find((t) => same(t.target, from));
  if (!cur) return from;
  const cx = cur.box.x + cur.box.w / 2;
  const cy = cur.box.y + cur.box.h / 2;
  let best = from;
  let bestScore = Infinity;
  for (const t of list) {
    if (same(t.target, from)) continue;
    const gap =
      dir === 'right' ? t.box.x - cur.box.x - cur.box.w
      : dir === 'left' ? cur.box.x - t.box.x - t.box.w
      : dir === 'down' ? t.box.y - cur.box.y - cur.box.h
      : cur.box.y - t.box.y - t.box.h;
    if (gap < 0) continue;
    const dx = (t.box.x + t.box.w / 2 - cx) / CELL_X;
    const dy = (t.box.y + t.box.h / 2 - cy) / CELL_Y;
    const [along, across] =
      dir === 'right' ? [dx, dy] : dir === 'left' ? [-dx, dy] : dir === 'down' ? [dy, dx] : [-dy, dx];
    const score = along + 2 * Math.abs(across);
    if (score < bestScore) {
      best = t.target;
      bestScore = score;
    }
  }
  return best;
}

// What a [+] puts: the slot the server's placement rule takes. A bubble itself
// is not one.
export const slotOf = (t: Target) => (t.kind === 'bubble' ? null : t.kind);

// An arrow runs from the right side of a predecessor to the left side of its
// successor, 6px clear of both, and never behind a box: it only uses the gaps
// between the columns and the room between two lines of boxes. The parent arrow
// is an elbow (a parent always stands one column before its child, and a subtree
// owns its lines). An extra one, which can join any two, ends lower so it never
// lands on the parent arrow's end: a curve when the successor is in the next
// column, else routed between the lines.
export function arrowPath(p: Pictured, a: Arrow): string {
  const from = p.boxes[a.from];
  const to = p.boxes[a.to];
  if (!from || !to) return '';
  const sx = from.x + BW + 6;
  const sy = from.y + BH / 2;
  const tx = to.x - 6;
  if (!a.extra) return `M${sx} ${sy}H${to.x - 24}V${to.y + BH / 2}H${tx}`;
  const ty = to.y + BH / 2 + 28;
  if (to.x === from.x + CELL_X) {
    const mid = from.x + BW + 24;
    return `M${sx} ${sy}C${mid} ${sy} ${mid} ${ty} ${tx} ${ty}`;
  }
  // shortcut: two such arrows share a stretch when they use the same gap; give
  // each its own track if a roadmap ever has enough joins to confuse.
  const between = to.y < from.y ? from.y - 22 : from.y + BH + 22;
  return `M${sx} ${sy}H${from.x + BW + 16}V${between}H${to.x - 16}V${ty}H${tx}`;
}

// How many of a bubble's inner cells are filled for done of total, the
// terminal's rule (filledCells in internal/tui/layerdraw.go): halfway work
// never looks untouched or finished — one ticket done of forty is one cell, and
// one open ticket of forty leaves one cell empty.
export function filledCells(done: number, total: number): number {
  if (total <= 0) return 0;
  let n = Math.round((FILL_CELLS * done) / total);
  if (done > 0 && done < total) n = Math.min(Math.max(n, 1), FILL_CELLS - 1);
  return n;
}

// The width of the fill inside a bubble of this inner width.
export const fillWidth = (done: number, total: number, inner: number) =>
  (filledCells(done, total) / FILL_CELLS) * inner;

// Where a bubble's name is cut: a long one keeps its start and says so; the
// full name is on the bubble's label and in its detail.
export const NAME_MAX = 18;
export const shortName = (label: string) => {
  const chars = [...label];
  return chars.length > NAME_MAX ? chars.slice(0, NAME_MAX - 1).join('') + '…' : label;
};
