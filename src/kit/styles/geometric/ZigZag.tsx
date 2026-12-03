import type { CSSProperties } from 'react';

interface ZigZagProps {
  color?: string;
  sizeVw?: number;
  isFloating?: boolean;
  style?: CSSProperties;
}

/** Bold zig-zag line. */
export function ZigZag({ color = '#111', sizeVw = 12, isFloating = true, style }: ZigZagProps) {
  return (
    <svg viewBox="0 0 120 50" style={{ width: `${sizeVw}vw`, animation: isFloating ? 'mem-float 6.5s ease-in-out -3s infinite' : undefined, ...style }}>
      <polyline points="4,40 24,8 44,40 64,8 84,40 104,8 116,30" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
