import { motion } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import type { Stage } from '../data/stages';

export type CampState = 'todo' | 'progress' | 'done';

type Props = {
  stage: Stage;
  x: number;
  y: number;
  pct: number;
  state: CampState;
  foggy: boolean;
  labelSide: 'left' | 'right';
  onOpen: () => void;
};

// One camp on the trail: a tent, a flag with the stage number, a lantern and a label.
// It is a real button for keyboard and screen reader users (role, tabIndex, Enter/Space).
export function Camp({ stage, x, y, pct, state, foggy, labelSide, onOpen }: Props) {
  const percent = Math.round(pct * 100);
  const line1 = `${stage.num} · ${stage.title}`;
  const line2 = `${stage.camp} · ${percent}%`;
  // Rough text width so the label background fits (about 7.4px per letter)
  const labelW = Math.max(line1.length * 8, line2.length * 6.6) + 26;
  const labelX = labelSide === 'right' ? 34 : -34 - labelW;

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g
        className={`camp camp-${state}${foggy ? ' camp-foggy' : ''}${stage.optional ? ' camp-optional' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`${line1}. ${stage.camp}. ${percent}% done. Open details.`}
        onClick={onOpen}
        onKeyDown={onKey}
        whileHover={{ y: -6 }}
        whileFocus={{ y: -6 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      >
        {/* big invisible circle = easier to click */}
        <circle r="46" cy="-18" className="hit" />

        {/* lantern glow (only visible in the evening and at night) */}
        <circle r="60" cy="-10" className="lantern-glow" />

        <g className="camp-body">
          {/* ground shadow */}
          <ellipse cx="0" cy="2" rx="34" ry="7" className="shadow" />

          {/* tent */}
          <path d="M -28 0 L 0 -40 L 28 0 Z" className="tent" />
          <path d="M -28 0 L 0 -40 L -6 0 Z" className="tent-side" />
          <path d="M -7 0 L 0 -18 L 7 0 Z" className="tent-door" />

          {/* flag pole and flag with the stage number */}
          <line x1="0" y1="-40" x2="0" y2="-74" className="pole" />
          <g className={state === 'done' ? 'flag wave' : 'flag'}>
            <path d="M 0 -74 L 30 -67 L 0 -58 Z" className="flag-cloth" />
          </g>
          <text x="10" y="-63" className="flag-num">
            {stage.num}
          </text>

          {/* lantern */}
          <circle cx="16" cy="-6" r="3.5" className="lantern" />
        </g>

        {/* label */}
        <g transform={`translate(${labelX} -58)`} className="camp-label">
          <rect width={labelW} height="42" rx="10" />
          <text x="13" y="18" className="l1">
            {line1}
          </text>
          <text x="13" y="34" className="l2">
            {line2}
          </text>
          {/* tiny progress bar inside the label */}
          <rect x="13" y="38" width={labelW - 26} height="2" className="bar-bg" />
          <rect x="13" y="38" width={(labelW - 26) * pct} height="2" className="bar" />
        </g>

        {foggy && (
          <g className="fog" aria-hidden="true">
            <ellipse cx="-10" cy="-20" rx="60" ry="26" />
            <ellipse cx="25" cy="-36" rx="44" ry="20" />
          </g>
        )}
      </motion.g>
    </g>
  );
}

// "When to apply" signpost: a small wooden sign next to a camp.
export function Signpost({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 6.6 + 20;
  return (
    <g transform={`translate(${x} ${y})`} className="signpost" aria-hidden="true">
      <rect x="-3" y="-34" width="6" height="36" className="post" />
      <path d={`M -4 -48 H ${w - 4} L ${w + 6} -38 L ${w - 4} -28 H -4 Z`} className="board" />
      <text x="4" y="-34" className="sign-text">
        💼 {text}
      </text>
    </g>
  );
}
