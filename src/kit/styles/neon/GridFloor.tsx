interface GridFloorProps {
  /** Colour of the lines running away from the viewer. */
  lineColor?: string;
  /** Colour of the horizontal lines; defaults to `lineColor`. */
  crossColor?: string;
  baseColor?: string;
  /** Height of the floor as a percentage of the container. */
  heightPercent?: number;
  /** Size of one grid cell, in vw. */
  cellVw?: number;
  /** Seconds a cell takes to scroll past; 0 freezes the floor. */
  speedSeconds?: number;
}

/** Perspective grid floor that scrolls toward the viewer. Anchor it to the bottom of a positioned parent. */
export function GridFloor({ lineColor = 'rgb(255 0 200 / 0.85)', crossColor, baseColor = '#12002b', heightPercent = 34, cellVw = 5, speedSeconds = 1.2 }: GridFloorProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: '-50%',
        right: '-50%',
        bottom: 0,
        height: `${heightPercent}%`,
        backgroundColor: baseColor,
        backgroundImage: `linear-gradient(${crossColor ?? lineColor} 2px, transparent 2px), linear-gradient(90deg, ${lineColor} 2px, transparent 2px)`,
        backgroundSize: `${cellVw}vw ${cellVw}vw`,
        transform: 'perspective(40vw) rotateX(62deg)',
        transformOrigin: 'top center',
        animation: speedSeconds > 0 ? `floor-run ${speedSeconds}s linear infinite` : undefined,
      }}
    />
  );
}
