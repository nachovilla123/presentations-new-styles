interface PixelGroundProps {
  /** Height as any CSS length. */
  height?: string;
  /** Seconds for one scroll cycle; 0 freezes it. */
  speedSeconds?: number;
}

/** Scrolling grass-and-dirt strip for platformer-style slides. Anchor it to the bottom of a positioned parent. */
export function PixelGround({ height = '6vw', speedSeconds = 1.2 }: PixelGroundProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height,
        backgroundColor: '#3a8a3a',
        backgroundImage: 'linear-gradient(90deg, #2d6e2d 4vw, transparent 4vw), linear-gradient(#5fc75f 1.2vw, #8b5a2b 1.2vw)',
        backgroundSize: '8vw 100%, 100% 100%',
        animation: speedSeconds > 0 ? `pixel-ground ${speedSeconds}s steps(8) infinite` : undefined,
      }}
    />
  );
}
