interface BendayDotsProps {
  dotColor?: string;
  backgroundColor?: string;
  /** Spacing between dots in vw. */
  sizeVw?: number;
  isDrifting?: boolean;
  opacity?: number;
}

/** Comic-book halftone dots filling the positioned parent. */
export function BendayDots({ dotColor = '#e4002b', backgroundColor = '#ffd400', sizeVw = 1.9, isDrifting = true, opacity = 1 }: BendayDotsProps) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        backgroundColor,
        backgroundImage: `radial-gradient(circle, ${dotColor} 0 28%, transparent 30%)`,
        backgroundSize: `${sizeVw}vw ${sizeVw}vw`,
        animation: isDrifting ? 'benday-drift 6s linear infinite' : undefined,
        pointerEvents: 'none',
      }}
      aria-hidden
    />
  );
}
