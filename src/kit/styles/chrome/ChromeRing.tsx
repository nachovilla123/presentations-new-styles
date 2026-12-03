import type { CSSProperties } from 'react';

interface ChromeRingProps {
  /** Diameter in vw. */
  sizeVw?: number;
  isReversed?: boolean;
  style?: CSSProperties;
}

/** Slowly rotating chrome ring. Position it through `style` (`position: absolute`, offsets). */
export function ChromeRing({ sizeVw = 20, isReversed = false, style }: ChromeRingProps) {
  return <div className="chrome-ring" style={{ width: `${sizeVw}vw`, height: `${sizeVw}vw`, animationDirection: isReversed ? 'reverse' : 'normal', ...style }} />;
}
