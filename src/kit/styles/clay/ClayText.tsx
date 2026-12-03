import type { CSSProperties, ReactNode } from 'react';

interface ClayTextProps {
  children: ReactNode;
  color?: string;
  style?: CSSProperties;
}

/** Chunky, extruded lettering as if pressed out of clay. */
export function ClayText({ children, color = '#f48a8a', style }: ClayTextProps) {
  return (
    <span className="clay-text" style={{ color, ...style }}>
      {children}
    </span>
  );
}
