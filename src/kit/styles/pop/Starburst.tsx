import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface StarburstProps {
  children?: ReactNode;
  /** Number of spikes. */
  spikes?: number;
  fill?: string;
  stroke?: string;
  /** Diameter in vw. */
  sizeVw?: number;
  /** Plays a bouncy entrance and then a gentle wobble. */
  isAnimated?: boolean;
}

/** Comic "explosion" shape with centred content. */
export function Starburst({ children, spikes = 24, fill = '#fff', stroke = '#111', sizeVw = 40, isAnimated = true }: StarburstProps) {
  const points = Array.from({ length: spikes * 2 }, (_, index) => {
    const angle = (index / (spikes * 2)) * Math.PI * 2;
    const radius = index % 2 === 0 ? 48 : 32;
    return `${50 + Math.cos(angle) * radius},${50 + Math.sin(angle) * radius}`;
  }).join(' ');

  return (
    <div style={{ position: 'relative', width: `${sizeVw}vw`, height: `${sizeVw}vw`, display: 'grid', placeItems: 'center' }}>
      <motion.svg
        viewBox="0 0 100 100"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        initial={isAnimated ? { scale: 0, rotate: -40 } : false}
        animate={isAnimated ? { scale: [0, 1.15, 1], rotate: [-40, 6, 0] } : undefined}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <motion.polygon
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
          style={{ transformOrigin: '50% 50%' }}
          animate={isAnimated ? { scale: [1, 1.04, 1], rotate: [0, 3, -3, 0] } : undefined}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
}
