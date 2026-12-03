import type { CSSProperties, ReactNode } from 'react';

interface PopTextProps {
  children: ReactNode;
  color?: string;
  outlineColor?: string;
  /** Shakes like a comic sound effect. */
  isShaking?: boolean;
  style?: CSSProperties;
}

/** Comic sound-effect lettering: thick outline, hard offset shadow. */
export function PopText({ children, color = '#e4002b', outlineColor = '#111', isShaking = false, style }: PopTextProps) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: "'Bangers', cursive",
        color,
        WebkitTextStroke: `0.35vw ${outlineColor}`,
        paintOrder: 'stroke fill',
        textShadow: `0.7vw 0.7vw 0 ${outlineColor}`,
        letterSpacing: '0.02em',
        animation: isShaking ? 'pop-shake 0.5s steps(2) infinite' : undefined,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
