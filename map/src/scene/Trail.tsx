import { motion, useTransform, type MotionValue } from 'framer-motion';
import { SIDE_TRAIL_D, TRAIL_D } from './layout';

type Props = {
  walked: MotionValue<number>; // how far the hiker has walked (same value the hiker uses)
  total: number;
};

export function Trail({ walked, total }: Props) {
  // Show only the walked part of the bright line:
  // dash = walked length, gap = the rest.
  const dash = useTransform(walked, (w) => `${w} ${total + 10}`);

  return (
    <g className="trail">
      <path d={TRAIL_D} className="trail-bed" />
      <path d={TRAIL_D} className="trail-dash" />
      <motion.path d={TRAIL_D} className="trail-walked" style={{ strokeDasharray: dash }} />
      {/* Optional side trail to the AI peak */}
      <path d={SIDE_TRAIL_D} className="trail-side" />
    </g>
  );
}
