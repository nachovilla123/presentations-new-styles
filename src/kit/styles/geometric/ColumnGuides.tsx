import { motion } from 'motion/react';

interface ColumnGuidesProps {
  columns?: number;
  color?: string;
  /** Draws the guides top-to-bottom on mount. */
  isAnimated?: boolean;
}

/** Thin vertical column lines that expose the layout grid (Swiss style). */
export function ColumnGuides({ columns = 12, color = 'rgb(0 0 0 / 0.08)', isAnimated = true }: ColumnGuidesProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden>
      {Array.from({ length: columns - 1 }, (_, index) => (
        <motion.i
          key={index}
          style={{ position: 'absolute', top: 0, bottom: 0, left: `${((index + 1) / columns) * 100}%`, width: 1, background: color, transformOrigin: 'top' }}
          initial={isAnimated ? { scaleY: 0 } : false}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.1, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  );
}
