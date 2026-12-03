import type { CSSProperties, ReactNode } from 'react';

interface GlassPanelProps {
  children?: ReactNode;
  /** Border radius, any CSS length. */
  radius?: string;
  /** Blur strength in px. */
  blur?: number;
  style?: CSSProperties;
}

/** Frosted-glass panel. It only reads well on top of colourful, moving shapes (see `GlowBlobs`). */
export function GlassPanel({ children, radius = '1.6vw', blur = 20, style }: GlassPanelProps) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgb(255 255 255 / 0.2), rgb(255 255 255 / 0.05))',
        backdropFilter: `blur(${blur}px) saturate(170%)`,
        WebkitBackdropFilter: `blur(${blur}px) saturate(170%)`,
        border: '1px solid rgb(255 255 255 / 0.3)',
        borderRadius: radius,
        boxShadow: '0 1.4vw 3vw -1vw rgb(0 0 0 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.4)',
        color: '#fff',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
