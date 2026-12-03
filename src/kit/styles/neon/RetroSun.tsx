interface RetroSunProps {
  /** Diameter in vw. */
  sizeVw?: number;
  /** Top, middle and bottom colours of the vertical gradient. */
  colors?: readonly [string, string, string];
  /** Cuts horizontal stripes through the lower half, like the classic synthwave sun. */
  isStriped?: boolean;
  isPulsing?: boolean;
}

/** Big gradient sun. Place it with a wrapper (`position: absolute; bottom: …`). */
export function RetroSun({ sizeVw = 24, colors = ['#ffe45e', '#ff8c00', '#ff0080'], isStriped = true, isPulsing = true }: RetroSunProps) {
  const stripes = 'repeating-linear-gradient(180deg, #000 0 3.2vw, transparent 3.2vw 3.6vw)';
  return (
    <div
      style={{
        width: `${sizeVw}vw`,
        height: `${sizeVw}vw`,
        borderRadius: '50%',
        background: `linear-gradient(180deg, ${colors[0]} 0%, ${colors[1]} 40%, ${colors[2]} 100%)`,
        WebkitMaskImage: isStriped ? stripes : undefined,
        maskImage: isStriped ? stripes : undefined,
        filter: 'drop-shadow(0 0 3vw rgb(255 0 128 / 0.65))',
        animation: isPulsing ? 'sun-pulse 4s ease-in-out infinite' : undefined,
      }}
    />
  );
}
