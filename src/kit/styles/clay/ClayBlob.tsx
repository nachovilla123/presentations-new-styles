import type { CSSProperties } from 'react';

interface ClayBlobProps {
  color?: string;
  /** Size in vw. */
  sizeVw?: number;
  /** Any CSS border-radius: `50%` is a ball, `3vw` a soft cube. */
  radius?: string;
  /** Seconds per bounce. */
  bobSeconds?: number;
  tiltDeg?: number;
  style?: CSSProperties;
}

/** Soft modelling-clay shape with inner highlights that squashes and stretches as it bounces. */
export function ClayBlob({ color = '#f4a6c0', sizeVw = 12, radius = '50%', bobSeconds = 4, tiltDeg = 0, style }: ClayBlobProps) {
  return (
    <div
      className="clay"
      style={{ position: 'relative', width: `${sizeVw}vw`, height: `${sizeVw}vw`, borderRadius: radius, ['--clay' as string]: color, ['--bob' as string]: `${bobSeconds}s`, ['--tilt' as string]: `${tiltDeg}deg`, ...style } as CSSProperties}
    />
  );
}
