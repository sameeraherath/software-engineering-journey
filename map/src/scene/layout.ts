// Map coordinates. The whole scene is drawn in a 1600 x 900 box (the SVG viewBox),
// so these numbers are the same on every screen size.

export const W = 1600;
export const H = 900;

// The SVG uses "meet": the whole 1600 x 900 box always fits on screen.
// On screens with another shape, the extra space around it shows more of
// the world (sky, ground, trees), drawn this far outside the box.
export const X_PAD = 700;
export const Y_PAD = 400;

type Pt = { x: number; y: number };

// One point per camp, in the same order as STAGES (01 ... 07, then 08).
export const CAMPS: Pt[] = [
  { x: 210, y: 790 }, // 01 Forest Base Camp
  { x: 520, y: 712 }, // 02
  { x: 330, y: 600 }, // 03
  { x: 640, y: 505 }, // 04
  { x: 470, y: 398 }, // 05
  { x: 760, y: 300 }, // 06
  { x: 900, y: 150 }, // 07 Summit
  { x: 1300, y: 272 }, // 08 side peak
];

// Turn a list of points into one smooth curve (Catmull-Rom -> Bezier).
export function smoothPath(pts: Pt[]): string {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

// Main trail: base camp -> summit (stages 01 - 07)
export const TRAIL_POINTS = CAMPS.slice(0, 7);
export const TRAIL_D = smoothPath(TRAIL_POINTS);

// Side trail: summit -> saddle -> side peak (stage 08)
export const SIDE_TRAIL_D = smoothPath([
  CAMPS[6],
  { x: 1040, y: 300 },
  { x: 1135, y: 345 },
  CAMPS[7],
]);

// Small seeded random generator so trees and stars land in the same place every time.
export function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
