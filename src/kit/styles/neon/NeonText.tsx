import type { CSSProperties, ReactNode } from 'react';

interface NeonTextProps {
  children: ReactNode;
  /** Glow colour. */
  color?: string;
  /** Second, wider halo colour. */
  haloColor?: string;
  /** Makes the tube flicker like a failing sign. */
  isFlickering?: boolean;
  style?: CSSProperties;
}

/** Glowing neon-tube text: white core, coloured glow. Pair it with a dark background. */
export function NeonText({ children, color = '#ff2bd6', haloColor = '#7a00ff', isFlickering = false, style }: NeonTextProps) {
  return (
    <span
      style={{
        fontFamily: "'Orbitron', sans-serif",
        fontWeight: 900,
        color: '#fff',
        textShadow: `0 0 0.15em #fff, 0 0 0.4em ${color}, 0 0 0.9em ${color}, 0 0 1.6em ${haloColor}`,
        animation: isFlickering ? 'neon-flicker 5s infinite' : undefined,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
