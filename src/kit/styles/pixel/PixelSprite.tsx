type Palette = Readonly<Record<string, string>>;

export interface PixelBitmap {
  /** One string per row; `.` is transparent, any other character looks up `palette` (`#` is the default ink). */
  rows: readonly string[];
  palette: Palette;
}

/** Ready-made 8×8 sprites. */
export const PIXEL_SPRITES = {
  heart: { rows: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...', '........'], palette: { '#': '#ff004d' } },
  ghost: { rows: ['..####..', '.######.', '########', '#WB##WB#', '########', '########', '########', '##.##.##'], palette: { '#': '#f4f4f4', W: '#fff', B: '#29adff' } },
  coin: { rows: ['..####..', '.#YYYY#.', '#YY##YY#', '#YY##YY#', '#YY##YY#', '#YY##YY#', '.#YYYY#.', '..####..'], palette: { '#': '#7c5c00', Y: '#ffec27' } },
} as const satisfies Record<string, PixelBitmap>;

interface PixelSpriteProps {
  sprite: PixelBitmap;
  /** Width as any CSS length. */
  size?: string;
  /** Makes the sprite hop in 2 frames, like an 8-bit idle. */
  isHopping?: boolean;
}

/** Draws a bitmap defined as text rows. Crisp at any size. */
export function PixelSprite({ sprite, size = '4vw', isHopping = false }: PixelSpriteProps) {
  const rows = sprite.rows.length;
  const columns = sprite.rows[0]?.length ?? 0;
  return (
    <svg
      className="pixel"
      viewBox={`0 0 ${columns} ${rows}`}
      style={{ width: size, display: 'block', animation: isHopping ? 'pixel-hop 0.5s steps(1) infinite' : undefined }}
    >
      {sprite.rows.flatMap((row, y) =>
        row.split('').map((cell, x) =>
          cell === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={sprite.palette[cell] ?? sprite.palette['#']} />,
        ),
      )}
    </svg>
  );
}
