import type { CSSProperties } from 'react';

interface SparkleProps {
  sizeVw?: number;
  /** Seconds before the twinkle starts, to desynchronise several sparkles. */
  delay?: number;
  fill?: string;
  stroke?: string;
  style?: CSSProperties;
}

/** Four-point twinkling star. */
export function Sparkle({ sizeVw = 4, delay = 0, fill = '#fff', stroke = '#6f86c9', style }: SparkleProps) {
  return (
    <svg viewBox="0 0 40 40" style={{ width: `${sizeVw}vw`, animation: `twinkle 2.6s ease-in-out ${delay}s infinite`, ...style }}>
      <path d="M20 0 C21 14 26 19 40 20 C26 21 21 26 20 40 C19 26 14 21 0 20 C14 19 19 14 20 0Z" fill={fill} stroke={stroke} strokeWidth="1" />
    </svg>
  );
}
