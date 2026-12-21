// Geometry for the "problem to peace" scene. Every stroke is a list of points with three shapes:
// 0 = tangle, 1 = UML class diagram, 2 = finished app. Moving between them is plain interpolation,
// so the same lines really do turn from one into the next.

export type Pt = [number, number];
type Box = [x: number, y: number, w: number, h: number];
/** 144 steps divides evenly by 1, 2, 3 and 4 segments, so every corner lands exactly on a point. */
const N = 145;

type Label = { text: string; at: Pt; rot?: number };
export type Entity = {
  /** The same thing named three ways: a worry, a class, a part of the app. */
  title: [Label, Label, Label];
  rows: [string[], string[]];
  uml: Box;
  app: Box;
};
export type Layout = {
  w: number;
  h: number;
  size: number;
  row: number;
  entities: Entity[];
  /** Association lines in the diagram, and what each becomes in the app. */
  links: { uml: Pt[]; app: Pt[] }[];
  marks: Label[];
};

const line = (pts: Pt[]): Pt[] => {
  const segs = pts.length - 1;
  return Array.from({ length: N }, (_, i) => {
    const t = (i / (N - 1)) * segs;
    const k = Math.min(Math.floor(t), segs - 1);
    const f = t - k;
    return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f];
  });
};
const corners = ([x, y, w, h]: Box): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];

/** A loose hand-drawn scribble. Fixed per stroke index so server and browser draw the same one. */
const scribble = (i: number, w: number, h: number): Pt[] => {
  const a = 1.3 + ((i * 7) % 5) * 0.37;
  const b = 1.7 + ((i * 3) % 4) * 0.45;
  const cx = w * (0.5 + 0.16 * Math.sin(i * 2.4));
  const cy = h * (0.5 + 0.1 * Math.cos(i * 1.7));
  return Array.from({ length: N }, (_, k) => {
    const t = (k / (N - 1)) * Math.PI * 2;
    return [
      cx + w * (0.24 * Math.sin(a * t + i) + 0.09 * Math.sin(3.1 * t + i * 2)),
      cy + h * (0.26 * Math.cos(b * t + i * 1.3) + 0.11 * Math.sin(2.7 * t + i)),
    ];
  });
};

const HEAD = 2.5; // title compartment height, in text sizes

export function strokes(l: Layout): [Pt[], Pt[], Pt[]][] {
  const shapes: [Pt[], Pt[]][] = [];
  for (const e of l.entities) {
    const head = l.size * HEAD;
    shapes.push([line(corners(e.uml)), line(corners(e.app))]);
    shapes.push([
      line([[e.uml[0], e.uml[1] + head], [e.uml[0] + e.uml[2], e.uml[1] + head]]),
      line([[e.app[0], e.app[1] + head], [e.app[0] + e.app[2], e.app[1] + head]]),
    ]);
  }
  for (const k of l.links) shapes.push([line(k.uml), line(k.app)]);
  return shapes.map(([u, a], i) => [scribble(i, l.w, l.h), u, a]);
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Path for one stroke at scene position s (0 to 2). Strokes settle one after another. */
export function pathAt(shape: [Pt[], Pt[], Pt[]], s: number, i: number, count: number): string {
  const k = s < 1 ? 0 : 1;
  const lag = 0.35;
  const t = ease(clamp((s - k) * (1 + lag) - (i / count) * lag));
  const from = shape[k];
  const to = shape[k + 1];
  let d = "";
  for (let p = 0; p < N; p++) {
    const x = from[p][0] + (to[p][0] - from[p][0]) * t;
    const y = from[p][1] + (to[p][1] - from[p][1]) * t;
    d += `${p ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/** How visible the words of one state are at position s. */
export const fade = (s: number, state: number) => clamp(1.25 - Math.abs(s - state) * 3.2).toFixed(3);

const title = (note: string, noteAt: Pt, rot: number, cls: string, part: string, uml: Box, app: Box, size: number): Entity["title"] => [
  { text: note, at: noteAt, rot },
  { text: cls, at: [uml[0] + size, uml[1] + size * 1.6] },
  { text: part, at: [app[0] + size, app[1] + size * 1.6] },
];

const entity = (size: number, note: string, at: Pt, rot: number, cls: string, part: string, attrs: string[], items: string[], uml: Box, app: Box): Entity => ({
  title: title(note, at, rot, cls, part, uml, app, size),
  rows: [attrs, items],
  uml,
  app,
});

// The example system: a small shop taking orders.
export const WIDE: Layout = {
  w: 1200, h: 600, size: 20, row: 32,
  entities: [
    entity(20, "Who ordered this?", [130, 130], -5, "Customer", "Customers", ["name: String", "phone: String"], ["Ada", "Ife", "Musa", "Tunde", "Zainab"], [70, 40, 270, 140], [90, 96, 250, 460]),
    entity(20, "It's in the chat somewhere", [420, 330], 3, "Order", "Order 1042", ["number: int", "date: Date", "total: Money"], ["Zainab, 3 items", "Ready for delivery"], [465, 200, 270, 180], [364, 96, 746, 170]),
    entity(20, "Do we still have any?", [840, 170], 6, "Product", "Items", ["name: String", "price: Money", "stock: int"], ["2 tote bags", "1 notebook", "All in stock"], [860, 30, 270, 180], [364, 290, 420, 266]),
    entity(20, "Did they pay?", [760, 500], -4, "Payment", "Paid", ["amount: Money", "paidOn: Date"], [], [860, 400, 270, 150], [808, 290, 302, 266]),
  ],
  links: [
    { uml: [[340, 110], [402, 110], [402, 290], [465, 290]], app: corners([66, 20, 1068, 560]) },
    { uml: [[735, 260], [797, 260], [797, 120], [860, 120]], app: [[66, 72], [500, 72], [900, 72], [1134, 72]] },
    { uml: [[735, 330], [797, 330], [797, 475], [860, 475]], app: [[900, 445], [940, 487], [1020, 395]] },
  ],
  marks: [
    { text: "1", at: [350, 98] }, { text: "0..*", at: [414, 280] },
    { text: "0..*", at: [745, 248] }, { text: "1..*", at: [815, 108] },
    { text: "1", at: [745, 356] }, { text: "1", at: [838, 502] },
  ],
};

export const TALL: Layout = {
  w: 360, h: 470, size: 14, row: 21,
  entities: [
    entity(14, "Who ordered this?", [24, 90], -6, "Customer", "Customers", ["name: String", "phone: String"], ["Ada", "Musa", "Tunde", "Zainab"], [10, 14, 150, 92], [22, 64, 128, 170]),
    entity(14, "It's in the chat somewhere", [70, 210], 4, "Order", "Order 1042", ["number: int", "date: Date", "total: Money"], ["Zainab", "3 items", "Ready to send"], [10, 180, 150, 112], [162, 64, 176, 170]),
    entity(14, "Do we still have any?", [150, 320], 5, "Product", "Items", ["name: String", "price: Money", "stock: int"], ["2 tote bags", "1 notebook", "All in stock"], [200, 14, 150, 112], [22, 246, 164, 196]),
    entity(14, "Did they pay?", [40, 410], -5, "Payment", "Paid", ["amount: Money", "paidOn: Date"], [], [200, 350, 150, 92], [198, 246, 140, 196]),
  ],
  links: [
    { uml: [[85, 106], [85, 180]], app: corners([8, 10, 344, 448]) },
    { uml: [[160, 215], [187, 215], [187, 80], [200, 80]], app: [[8, 48], [352, 48]] },
    { uml: [[160, 260], [187, 260], [187, 400], [200, 400]], app: [[238, 360], [258, 382], [300, 332]] },
  ],
  marks: [
    { text: "1", at: [92, 122] }, { text: "0..*", at: [92, 174] },
    { text: "0..*", at: [163, 210] }, { text: "1..*", at: [164, 78] },
    { text: "1", at: [165, 274] }, { text: "1", at: [175, 398] },
  ],
};

/** Paid panel fill: arrives only as the app finishes. */
export const paidFill = (s: number) => clamp((s - 1.7) / 0.3).toFixed(3);
/** Scene position for scroll progress p (0 to 1), with a pause on each state so it can be read. */
export const sceneAt = (p: number) => (p < 0.5 ? clamp((p - 0.08) / 0.34) : 1 + clamp((p - 0.58) / 0.3));
