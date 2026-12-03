import type { CSSProperties, ReactNode } from 'react';

interface RisoLayerProps {
  children: ReactNode;
  /** Seconds for the misregistration drift; vary it per layer. */
  durationSeconds?: number;
  isReversed?: boolean;
  style?: CSSProperties;
}

/** One "ink" layer: multiplies with the layers beneath and drifts slightly out of register. */
export function RisoLayer({ children, durationSeconds = 3.8, isReversed = false, style }: RisoLayerProps) {
  return (
    <div className="riso-layer" style={{ animationDuration: `${durationSeconds}s`, animationDirection: isReversed ? 'alternate-reverse' : 'alternate', ...style }}>
      {children}
    </div>
  );
}
