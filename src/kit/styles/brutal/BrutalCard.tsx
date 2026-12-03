import type { CSSProperties, ReactNode } from 'react';

interface BrutalCardProps {
  children: ReactNode;
  background?: string;
  rotationDeg?: number;
  /** Offset of the hard shadow, in vw. */
  shadowVw?: number;
  style?: CSSProperties;
}

/** Neobrutalist box: thick black border, hard offset shadow, flat saturated fill. */
export function BrutalCard({ children, background = '#ff90e8', rotationDeg = 0, shadowVw = 0.6, style }: BrutalCardProps) {
  return (
    <div
      style={{
        background,
        border: '0.3vw solid #000',
        borderRadius: '0.8vw',
        boxShadow: `${shadowVw}vw ${shadowVw}vw 0 #000`,
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700,
        color: '#000',
        padding: '1.6vw',
        transform: `rotate(${rotationDeg}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
