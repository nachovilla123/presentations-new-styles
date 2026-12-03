import { motion } from 'motion/react';

interface DrawnPathProps {
  /** SVG path data. Must live inside an `<svg>`. */
  d: string;
  delay?: number;
  duration?: number;
  stroke?: string;
  strokeWidth?: number;
}

/** A single stroke that draws itself. Chain several with increasing `delay` to sketch an illustration. */
export function DrawnPath({ d, delay = 0, duration = 1.1, stroke = '#111', strokeWidth = 5 }: DrawnPathProps) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration, delay, ease: 'easeInOut' }}
    />
  );
}
