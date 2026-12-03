interface TickerStripProps {
  /** Phrase repeated along the strip. */
  text: string;
  background?: string;
  color?: string;
}

/** Black-and-yellow ticker strip that scrolls forever. Anchor it with a wrapper (`position: absolute; bottom: …`). */
export function TickerStrip({ text, background = '#000', color = '#ffe14d' }: TickerStripProps) {
  return (
    <div className="neo-strip" style={{ position: 'relative', left: 0, right: 0, background, color }}>
      <div>{`${text} ✱ `.repeat(14)}</div>
    </div>
  );
}
