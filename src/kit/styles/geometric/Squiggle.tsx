import type { CSSProperties } from 'react';

interface SquiggleProps {
  color?: string;
  sizeVw?: number;
  /** Floats up and down while rotating. */
  isFloating?: boolean;
  style?: CSSProperties;
}

/** Hand-drawn wavy line, a staple of Memphis-style backgrounds. */
export function Squiggle({ color = '#00b3a4', sizeVw = 10, isFloating = true, style }: SquiggleProps) {
  return (
    <svg viewBox="0 0 100 100" style={{ width: `${sizeVw}vw`, animation: isFloating ? 'mem-float 7s ease-in-out infinite' : undefined, ...style }}>
      <path d="M5 50 Q20 10 35 50 T65 50 T95 50" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}
