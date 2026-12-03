import type { CSSProperties } from 'react';

interface RisoDotsProps {
  /** Ink colour of the dots. */
  ink?: string;
  /** Size of the patch in vw. */
  widthVw?: number;
  heightVw?: number;
  /** Dots fade out toward the right (or the left when mirrored). */
  isMirrored?: boolean;
  style?: CSSProperties;
}

/** Halftone patch that fades out, printed with `multiply` so it blends with neighbouring inks. */
export function RisoDots({ ink = '#ff48b0', widthVw = 24, heightVw = 10, isMirrored = false, style }: RisoDotsProps) {
  return (
    <div
      className="riso-dots"
      style={{ width: `${widthVw}vw`, height: `${heightVw}vw`, transform: isMirrored ? 'scaleX(-1)' : undefined, ['--ink' as string]: ink, ...style } as CSSProperties}
    />
  );
}
