import type { CSSProperties } from 'react';

const TEAR_SPEEDS = [
  { dur: '2.6s', delay: '0s' },
  { dur: '3.4s', delay: '-1.2s' },
  { dur: '4.1s', delay: '-2.6s' },
] as const;

interface ScanlineOverlayProps {
  /** Number of horizontal "tear" bars (0 to 3) sweeping down. */
  tearCount?: number;
}

/** CRT scanlines plus optional sweeping tear bars. Fills its positioned parent and ignores the pointer. */
export function ScanlineOverlay({ tearCount = 3 }: ScanlineOverlayProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} aria-hidden>
      {TEAR_SPEEDS.slice(0, tearCount).map((speed) => (
        <i key={speed.dur} className="tear" style={{ ['--dur' as string]: speed.dur, ['--delay' as string]: speed.delay } as CSSProperties} />
      ))}
      <div className="scanlines" />
    </div>
  );
}
