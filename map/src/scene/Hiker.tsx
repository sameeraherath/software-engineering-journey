import { motion, useTransform, type MotionValue } from 'framer-motion';
import { pointAt } from './trailGeometry';

type Props = {
  walked: MotionValue<number>;
  facing: 1 | -1; // 1 = looking right, -1 = looking left
  walking: boolean;
};

// Stand a little to the left of the tent, not inside it.
const OFFSET_X = -38;

export function Hiker({ walked, facing, walking }: Props) {
  // A MotionValue changes ~60 times a second without re-rendering React.
  // useTransform turns "distance walked" into an SVG transform.
  const transform = useTransform(walked, (d) => {
    const p = pointAt(d);
    return `translate(${p.x + OFFSET_X}px, ${p.y}px)`;
  });

  return (
    <motion.g style={{ transform }} className="hiker-pos">
      <g transform={`scale(${facing} 1)`}>
        <g className={walking ? 'hiker walking' : 'hiker'}>
          {/* headlamp beam (night only) */}
          <path d="M 7 -41 L 70 -60 L 70 -18 Z" className="headlamp-beam" />

          <ellipse cx="0" cy="1" rx="13" ry="3.5" className="shadow" />

          {/* legs */}
          <g className="leg leg-back">
            <rect x="-5" y="-18" width="5" height="18" rx="2" className="pants" />
            <rect x="-7" y="-3" width="9" height="4" rx="2" className="boot" />
          </g>
          <g className="leg leg-front">
            <rect x="1" y="-18" width="5" height="18" rx="2" className="pants" />
            <rect x="0" y="-3" width="9" height="4" rx="2" className="boot" />
          </g>

          {/* backpack */}
          <rect x="-15" y="-38" width="11" height="20" rx="4" className="pack" />
          <rect x="-16" y="-24" width="13" height="5" rx="2" className="bedroll" />

          {/* body (jacket) */}
          <rect x="-7" y="-38" width="14" height="22" rx="6" className="jacket" />

          {/* walking stick */}
          <line x1="11" y1="-26" x2="15" y2="1" className="stick" />
          <circle cx="9" cy="-27" r="3" className="skin" />

          {/* head + beanie + headlamp */}
          <circle cx="1" cy="-45" r="8" className="skin" />
          <circle cx="4.5" cy="-46" r="1.2" className="eye" />
          <path d="M -8 -47 Q 1 -60 10 -47 Z" className="beanie" />
          <circle cx="1" cy="-57" r="2.5" className="beanie" />
          <circle cx="8" cy="-48" r="2" className="headlamp" />
        </g>
      </g>
    </motion.g>
  );
}

// Little confetti burst when a camp is finished.
export function Confetti({ x, y }: { x: number; y: number }) {
  const colors = ['#f6c453', '#ef6f6c', '#5ec98a', '#6fb1e8', '#c58af0'];
  return (
    <g transform={`translate(${x} ${y - 40})`} aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => {
        const angle = (i / 22) * Math.PI * 2;
        const dist = 50 + (i % 4) * 18;
        return (
          <motion.rect
            key={i}
            width="6"
            height="10"
            rx="1.5"
            fill={colors[i % colors.length]}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist + 40,
              opacity: 0,
              rotate: 360,
            }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        );
      })}
    </g>
  );
}
