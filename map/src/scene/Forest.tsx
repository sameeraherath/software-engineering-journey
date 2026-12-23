import { useMemo } from 'react';
import { CAMPS, W, X_PAD, rng } from './layout';

// A cartoon pine tree: a trunk and three triangles stacked on top.
// (x, y) is the bottom of the trunk. h is the height.
function Pine({ x, y, h }: { x: number; y: number; h: number }) {
  const w = h * 0.55;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-h * 0.04} y={-h * 0.14} width={h * 0.08} height={h * 0.14} className="trunk" />
      <path d={`M ${-w / 2} ${-h * 0.12} L 0 ${-h * 0.62} L ${w / 2} ${-h * 0.12} Z`} />
      <path d={`M ${-w * 0.4} ${-h * 0.42} L 0 ${-h * 0.86} L ${w * 0.4} ${-h * 0.42} Z`} />
      <path d={`M ${-w * 0.28} ${-h * 0.68} L 0 ${-h} L ${w * 0.28} ${-h * 0.68} Z`} />
    </g>
  );
}

const nearCamp = (x: number, y: number, gap: number) =>
  CAMPS.some((c) => Math.abs(c.x - x) < gap && y - c.y > -10 && y - c.y < gap * 1.2);

type Tree = { x: number; y: number; h: number };

function makeRow(
  seed: number,
  count: number,
  y: number,
  hMin: number,
  hMax: number,
  skip?: [number, number],
) {
  const r = rng(seed);
  const trees: Tree[] = [];
  for (let i = 0; i < count; i++) {
    const x = (i / count) * (W + 2 * X_PAD) - X_PAD + r() * 30;
    if (skip && x > skip[0] && x < skip[1]) continue;
    trees.push({ x, y: y + r() * 18, h: hMin + r() * (hMax - hMin) });
  }
  return trees;
}

// Trees in the back: drawn before the trail and camps.
export function ForestBack() {
  const { slope, far } = useMemo(() => {
    // Small trees scattered on the lower slopes (the "tree line")
    const r = rng(42);
    const slope: Tree[] = [];
    while (slope.length < 46) {
      const x = 40 + r() * 1500;
      const y = 560 + r() * 230;
      const onMountain = x < 1100 ? y > 640 - x * 0.25 : y > 480 + (x - 1100) * 0.15;
      if (onMountain && !nearCamp(x, y, 70)) slope.push({ x, y, h: 22 + r() * 22 });
    }
    slope.sort((a, b) => a.y - b.y); // trees lower down are drawn in front
    return { slope, far: makeRow(3, 130, 812, 50, 80, [140, 290]) };
  }, []);

  return (
    <g>
      <g className="forest-slope">
        {slope.map((t, i) => (
          <Pine key={i} {...t} />
        ))}
      </g>
      <path
        className="ground"
        d="M -700 830 C -400 800, -200 830, 0 810 C 300 780, 520 830, 800 815 C 1100 800, 1300 835, 1600 805 C 1900 790, 2100 830, 2300 810 L 2300 1300 L -700 1300 Z"
      />
      <g className="forest-far">
        {far.map((t, i) => (
          <Pine key={i} {...t} />
        ))}
      </g>
    </g>
  );
}

// Trees in the front: big, dark, and drawn on top of everything.
export function ForestFront() {
  const { mid, near, flies } = useMemo(() => {
    const r = rng(99);
    return {
      mid: makeRow(11, 64, 872, 80, 120, [120, 320]),
      near: [
        { x: -10, y: 920, h: 330 },
        { x: 70, y: 935, h: 250 },
        { x: 1530, y: 925, h: 320 },
        { x: 1610, y: 915, h: 380 },
        { x: 1440, y: 945, h: 200 },
      ],
      flies: Array.from({ length: 28 }, () => ({
        x: r() * W,
        y: 700 + r() * 180,
        d: r() * 6,
      })),
    };
  }, []);

  return (
    <g>
      <g className="forest-mid sway">
        {mid.map((t, i) => (
          <Pine key={i} {...t} />
        ))}
      </g>

      {/* Morning mist, drifting through the trees */}
      <g className="mist">
        <ellipse cx="300" cy="830" rx="420" ry="40" />
        <ellipse cx="1050" cy="845" rx="520" ry="45" />
        <ellipse cx="700" cy="700" rx="360" ry="28" />
      </g>

      {/* Fireflies at night */}
      <g className="fireflies">
        {flies.map((f, i) => (
          <circle
            key={i}
            cx={f.x}
            cy={f.y}
            r="2.6"
            className="firefly"
            style={{ animationDelay: `${f.d}s` }}
          />
        ))}
      </g>

      <g className="forest-near">
        {near.map((t, i) => (
          <Pine key={i} {...t} />
        ))}
      </g>
    </g>
  );
}
