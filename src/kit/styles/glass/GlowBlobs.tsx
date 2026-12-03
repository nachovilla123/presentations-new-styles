import type { CSSProperties } from 'react';

interface GlowBlobsProps {
  /** CSS colours, one blob each (up to 4 positions are predefined). */
  colors?: readonly string[];
}

const SLOTS = [
  { left: '4%', top: '4%', size: '22vw', dx: '12vw', dy: '8vw', wander: '11s' },
  { left: '66%', top: '8%', size: '26vw', dx: '-8vw', dy: '8vw', wander: '15s' },
  { left: '38%', top: '62%', size: '24vw', dx: '8vw', dy: '-8vw', wander: '12s' },
  { left: '8%', top: '60%', size: '16vw', dx: '10vw', dy: '-4vw', wander: '13s' },
] as const;

/** Soft blurred colour blobs that wander slowly: the backdrop frosted glass needs. */
export function GlowBlobs({ colors = ['#ff4ecd', '#4d7cff', '#22e1c0'] }: GlowBlobsProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }} aria-hidden>
      {colors.slice(0, SLOTS.length).map((color, index) => {
        const slot = SLOTS[index];
        return (
          <div
            key={color}
            className="glow-blob"
            style={{ left: slot.left, top: slot.top, width: slot.size, height: slot.size, background: color, ['--dx' as string]: slot.dx, ['--dy' as string]: slot.dy, ['--wander' as string]: slot.wander } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
