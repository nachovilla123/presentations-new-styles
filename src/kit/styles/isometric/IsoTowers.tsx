import { motion } from 'motion/react';

const TILE_WIDTH = 150;
const TILE_HEIGHT = 75;

const PALETTES = [
  { top: '#ffd166', left: '#e8a93c', right: '#c98a22' },
  { top: '#7fd6c2', left: '#4aa393', right: '#35806f' },
  { top: '#ff8e72', left: '#d9644a', right: '#b04a34' },
  { top: '#a78bfa', left: '#7c5fd6', right: '#5d44ad' },
] as const;

interface Tower {
  id: string;
  cx: number;
  cy: number;
  height: number;
  depth: number;
  palette: (typeof PALETTES)[number];
}

interface IsoTowersProps {
  /** Rows of tower heights (SVG units, ~40 to 170 look good). */
  heights?: readonly (readonly number[])[];
  /** Towers grow in, then breathe, on a loop. */
  isBreathing?: boolean;
}

const DEFAULT_HEIGHTS = [
  [40, 90, 60, 130, 50],
  [110, 50, 160, 70, 100],
  [60, 140, 40, 120, 80],
  [150, 70, 100, 50, 170],
  [50, 110, 80, 150, 60],
] as const;

/** Isometric block city drawn with three polygons per tower. Fills its container (SVG 16:9, centred). */
export function IsoTowers({ heights = DEFAULT_HEIGHTS, isBreathing = true }: IsoTowersProps) {
  const towers: Tower[] = [];
  heights.forEach((row, rowIndex) =>
    row.forEach((height, colIndex) =>
      towers.push({
        id: `${rowIndex}-${colIndex}`,
        cx: 800 + (rowIndex - colIndex) * (TILE_WIDTH / 2),
        cy: 330 + (rowIndex + colIndex) * (TILE_HEIGHT / 2),
        height,
        depth: rowIndex + colIndex,
        palette: PALETTES[(rowIndex * 2 + colIndex) % PALETTES.length],
      }),
    ),
  );
  // Painter's algorithm: far towers first, near ones on top.
  towers.sort((a, b) => a.depth - b.depth);

  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      {towers.map((tower, index) => {
        const { cx, cy, height, palette } = tower;
        const half = TILE_WIDTH / 2;
        const baseY = cy + TILE_HEIGHT;
        return (
          <motion.g
            key={tower.id}
            style={{ transformOrigin: `${cx}px ${baseY}px` }}
            initial={{ scaleY: 0 }}
            animate={isBreathing ? { scaleY: [0, 1, 1, 0.78, 1] } : { scaleY: 1 }}
            transition={{ duration: 6, delay: tower.depth * 0.12 + index * 0.01, repeat: isBreathing ? Infinity : 0, times: [0, 0.18, 0.5, 0.75, 1], ease: 'easeInOut' }}
          >
            <polygon points={`${cx - half},${cy - height + TILE_HEIGHT / 2} ${cx},${cy - height + TILE_HEIGHT} ${cx},${baseY} ${cx - half},${cy + TILE_HEIGHT / 2}`} fill={palette.left} />
            <polygon points={`${cx + half},${cy - height + TILE_HEIGHT / 2} ${cx},${cy - height + TILE_HEIGHT} ${cx},${baseY} ${cx + half},${cy + TILE_HEIGHT / 2}`} fill={palette.right} />
            <polygon points={`${cx},${cy - height} ${cx + half},${cy - height + TILE_HEIGHT / 2} ${cx},${cy - height + TILE_HEIGHT} ${cx - half},${cy - height + TILE_HEIGHT / 2}`} fill={palette.top} />
          </motion.g>
        );
      })}
    </svg>
  );
}
