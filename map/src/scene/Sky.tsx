import { useMemo } from 'react';
import { H, W, X_PAD, Y_PAD, rng } from './layout';

// The sky: gradient, sun or moon, stars, clouds and birds.
// Colours come from CSS variables (see styles/theme.css), so changing
// the time of day only changes the variables, never this code.

type Props = { hour: number };

// Where the sun or moon is: a half circle across the sky.
function arc(t: number) {
  return { x: 80 + t * (W - 160), y: 560 - Math.sin(Math.PI * t) * 470 };
}

export function Sky({ hour }: Props) {
  const stars = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 150 }, () => ({
      x: -X_PAD + r() * (W + 2 * X_PAD),
      y: -Y_PAD + r() * (480 + Y_PAD),
      size: r() * 1.6 + 0.4,
      delay: r() * 4,
    }));
  }, []);

  const sunT = (hour - 5) / 14.5; // sun is up from 5:00 to 19:30
  const moonT = ((hour - 19.5 + 24) % 24) / 9.5; // moon from 19:30 to 5:00
  const sunUp = sunT > 0 && sunT < 1;
  const sun = arc(sunT);
  const moon = arc(moonT);

  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          {/* gradient spans the padded area too, so the horizon colour stays low */}
          <stop offset="0" className="sky-top" />
          <stop offset="0.55" className="sky-mid" />
          <stop offset="1" className="sky-bottom" />
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop offset="0" className="sun-stop" stopOpacity="0.7" />
          <stop offset="1" className="sun-stop" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moonGlow">
          <stop offset="0" stopColor="#fdf6d8" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fdf6d8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x={-X_PAD} y={-Y_PAD} width={W + 2 * X_PAD} height={H + Y_PAD} fill="url(#sky)" />

      {/* Stars only show at night (opacity from a CSS variable) */}
      <g className="stars">
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.size}
            className="star"
            style={{ animationDelay: `${s.delay}s` }}
          />
        ))}
        <line className="shooting-star" x1="1200" y1="60" x2="1290" y2="20" />
      </g>

      {sunUp && (
        <g className="sun" transform={`translate(${sun.x} ${sun.y})`}>
          <circle r="120" fill="url(#sunGlow)" />
          <circle r="42" className="sun-disc" />
        </g>
      )}

      {!sunUp && (
        <g className="moon" transform={`translate(${moon.x} ${moon.y})`}>
          <circle r="110" fill="url(#moonGlow)" />
          <circle r="34" fill="#f4efd6" />
          {/* little craters make it look cartoon-like */}
          <circle cx="-10" cy="-8" r="6" fill="#e2dcbf" />
          <circle cx="12" cy="6" r="4" fill="#e2dcbf" />
          <circle cx="-4" cy="14" r="3" fill="#e2dcbf" />
        </g>
      )}

      <Clouds />
      <Birds />
    </g>
  );
}

function Cloud({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="60" ry="22" />
      <circle cx="-25" cy="-12" r="24" />
      <circle cx="12" cy="-22" r="30" />
      <circle cx="42" cy="-6" r="20" />
    </g>
  );
}

function Clouds() {
  return (
    <g className="clouds">
      <g className="cloud-drift slow">
        <Cloud x={220} y={150} s={1.1} />
        <Cloud x={1250} y={110} s={0.9} />
      </g>
      <g className="cloud-drift fast">
        <Cloud x={640} y={90} s={0.7} />
        <Cloud x={1480} y={210} s={0.6} />
      </g>
    </g>
  );
}

function Birds() {
  const bird = 'm -8 0 q 4 -5 8 0 q 4 -5 8 0';
  return (
    <g className="birds">
      {[
        [380, 230],
        [405, 215],
        [430, 238],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={bird}
          transform={`translate(${x} ${y})`}
          className="bird"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
    </g>
  );
}
