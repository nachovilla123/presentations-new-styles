import type { CSSProperties, ReactNode } from 'react';

interface Win95WindowProps {
  title?: string;
  children?: ReactNode;
  style?: CSSProperties;
}

/** Retro desktop window with a blue title bar (vaporwave, 90s web). */
export function Win95Window({ title = 'aesthetic.exe', children, style }: Win95WindowProps) {
  return (
    <div className="win95" style={{ position: 'relative', ...style }}>
      <div className="win95-bar">
        <span>{title}</span>
        <span>▫ ✕</span>
      </div>
      <div style={{ padding: '1.2vw', fontSize: '2vw', lineHeight: 1.1 }}>{children}</div>
    </div>
  );
}
