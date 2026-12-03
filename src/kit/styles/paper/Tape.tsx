import type { CSSProperties } from 'react';

interface TapeProps {
  rotationDeg?: number;
  style?: CSSProperties;
}

/** Translucent strip of adhesive tape. */
export function Tape({ rotationDeg = -6, style }: TapeProps) {
  return <div className="tape" style={{ transform: `rotate(${rotationDeg}deg)`, ...style }} />;
}
