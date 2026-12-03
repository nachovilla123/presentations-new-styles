import { useId } from 'react';

interface GrainOverlayProps {
  opacity?: number;
}

/** Paper-grain noise laid over everything below it. Fills the positioned parent. */
export function GrainOverlay({ opacity = 0.45 }: GrainOverlayProps) {
  const filterId = useId();
  return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', mixBlendMode: 'multiply', opacity }} aria-hidden>
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.9 -0.25" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
}
