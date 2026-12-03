import type { CSSProperties, ReactNode } from 'react';

const EDGES = {
  rough: 'polygon(0 4%, 6% 0, 14% 5%, 24% 1%, 36% 6%, 48% 0, 60% 5%, 72% 1%, 86% 6%, 100% 2%, 98% 40%, 100% 70%, 97% 100%, 84% 95%, 70% 100%, 56% 96%, 42% 100%, 28% 95%, 14% 100%, 0 96%, 2% 60%)',
  straight: 'polygon(2% 0, 100% 3%, 97% 28%, 100% 55%, 96% 80%, 100% 100%, 0 97%, 3% 70%, 0 42%, 3% 18%)',
} as const;

interface TornPaperProps {
  children?: ReactNode;
  color?: string;
  edge?: keyof typeof EDGES;
  rotationDeg?: number;
  /** Gentle floating wobble. */
  isWobbling?: boolean;
  style?: CSSProperties;
}

/** Scrap of paper with torn edges and a soft cast shadow. Give it a size and position via `style`. */
export function TornPaper({ children, color = '#f6efe0', edge = 'rough', rotationDeg = 0, isWobbling = false, style }: TornPaperProps) {
  return (
    <div style={{ filter: 'drop-shadow(0.1vw 0.5vw 0.5vw rgb(60 40 20 / 0.28))', ...style }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          background: color,
          clipPath: EDGES[edge],
          transform: `rotate(${rotationDeg}deg)`,
          padding: '1vw',
          boxSizing: 'border-box',
          animation: isWobbling ? 'paper-wobble 6s ease-in-out infinite' : undefined,
          ['--r' as string]: `${rotationDeg}deg`,
        } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
