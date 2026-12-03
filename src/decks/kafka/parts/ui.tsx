import { motion } from 'motion/react';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

/** Palette shared by every Kafka slide: one colour per partition, one per consumer group. */
export const C = {
  accent: '#ffd166',
  partitions: ['#4cc9f0', '#f72585', '#b8f35c', '#c77dff'],
  ok: '#7affc9',
  bad: '#ff6b6b',
  dim: 'rgb(255 255 255 / 0.55)',
  line: 'rgb(255 255 255 / 0.28)',
  panel: 'rgb(255 255 255 / 0.07)',
  mono: "'IBM Plex Mono', ui-monospace, monospace",
} as const;

/** Counter that goes up every `ms`; restarts from 0 whenever `resetKey` changes. */
export function useTick(ms: number, resetKey: unknown = 0): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    setTick(0);
    const id = setInterval(() => setTick((current) => current + 1), ms);
    return () => clearInterval(id);
  }, [ms, resetKey]);
  return tick;
}

/** Positioned drawing area: children use absolute coordinates in %, so it scales with the slide. */
export function Stage({ height = '42vh', children, style }: { height?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: 'relative', width: '100%', height, marginTop: '1.4vw', ...style }}>{children}</div>
  );
}

interface BoxProps {
  label: string;
  sub?: string;
  color?: string;
  /** Position inside a `Stage`, as CSS values. */
  x?: string;
  y?: string;
  w?: string;
  h?: string;
  isDim?: boolean;
  isDead?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}

/** Labelled node (producer, broker, consumer…). */
export function Box({ label, sub, color = C.accent, x, y, w = '12vw', h, isDim, isDead, children, style }: BoxProps) {
  return (
    <motion.div
      animate={{ opacity: isDead ? 0.28 : isDim ? 0.45 : 1, scale: isDead ? 0.96 : 1 }}
      transition={{ duration: 0.4 }}
      style={{
        position: x !== undefined || y !== undefined ? 'absolute' : 'relative',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        padding: '0.7vw 0.8vw',
        borderRadius: 10,
        border: `2px solid ${isDead ? C.bad : color}`,
        background: C.panel,
        color: '#fff',
        ...style,
      }}
    >
      <div style={{ fontWeight: 700, fontSize: '1.25vw', lineHeight: 1.1, color: isDead ? C.bad : color }}>{label}</div>
      {sub && <div style={{ fontFamily: C.mono, fontSize: '0.95vw', marginTop: '0.25vw', color: C.dim }}>{sub}</div>}
      {children}
    </motion.div>
  );
}

interface CellProps {
  label?: string;
  color: string;
  size?: string;
  isFaded?: boolean;
  isGlowing?: boolean;
  isStruck?: boolean;
}

/** One message in a log. Pops in when mounted. */
export function Cell({ label, color, size = '3vw', isFaded, isGlowing, isStruck }: CellProps) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: isFaded ? 0.22 : 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
        boxSizing: 'border-box',
        borderRadius: 7,
        background: color,
        color: '#0f1626',
        fontFamily: C.mono,
        fontWeight: 700,
        fontSize: '1.1vw',
        boxShadow: isGlowing ? `0 0 1.6vw ${color}` : 'none',
        textDecoration: isStruck ? 'line-through' : 'none',
      }}
    >
      {label}
    </motion.div>
  );
}

export interface LogCell {
  id: string | number;
  label?: string;
  color: string;
  isFaded?: boolean;
  isGlowing?: boolean;
}

export interface LogPointer {
  /** Index in the visible cells that the pointer points at (the next one to read). */
  at: number;
  label: string;
  color: string;
}

interface LogProps {
  cells: readonly LogCell[];
  /** Offset shown under the first cell. */
  firstOffset?: number;
  pointers?: readonly LogPointer[];
  cell?: number;
  gap?: number;
  /** Reserved empty slots after the cells so the row doesn't resize while it grows. */
  slots?: number;
  title?: string;
  titleColor?: string;
}

/** A partition: a row of cells with offsets underneath and optional reader pointers. */
export function Log({ cells, firstOffset = 0, pointers = [], cell = 3, gap = 0.45, slots = 0, title, titleColor = C.dim }: LogProps) {
  const total = Math.max(slots, cells.length);
  const pitch = cell + gap;
  return (
    <div>
      {title && <div style={{ fontFamily: C.mono, fontSize: '1vw', color: titleColor, marginBottom: '0.4vw', fontWeight: 600 }}>{title}</div>}
      <div style={{ position: 'relative', height: `${cell}vw`, width: `${total * pitch}vw` }}>
        {Array.from({ length: total }).map((_, index) => (
          <div key={`slot-${index}`} style={{ position: 'absolute', left: `${index * pitch}vw`, width: `${cell}vw`, height: `${cell}vw`, borderRadius: 7, border: `1px dashed ${C.line}`, boxSizing: 'border-box', opacity: 0.5 }} />
        ))}
        {cells.map((entry, index) => (
          <div key={entry.id} style={{ position: 'absolute', left: `${index * pitch}vw` }}>
            <Cell label={entry.label} color={entry.color} size={`${cell}vw`} isFaded={entry.isFaded} isGlowing={entry.isGlowing} />
          </div>
        ))}
      </div>
      <div style={{ position: 'relative', width: `${total * pitch}vw`, height: '1.3vw', fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>
        {Array.from({ length: total }).map((_, index) => (
          <span key={index} style={{ position: 'absolute', left: `${index * pitch}vw`, width: `${cell}vw`, textAlign: 'center' }}>{firstOffset + index}</span>
        ))}
      </div>
      <div style={{ position: 'relative', width: `${total * pitch}vw`, height: pointers.length ? '3vw' : 0 }}>
        {pointers.map((pointer, row) => (
          <motion.div
            key={pointer.label}
            animate={{ left: `${pointer.at * pitch}vw` }}
            transition={{ type: 'spring', stiffness: 130, damping: 18 }}
            style={{ position: 'absolute', top: `${row * 1.5}vw`, width: `${cell}vw`, textAlign: 'center', color: pointer.color, fontSize: '0.95vw', fontWeight: 700, lineHeight: 1 }}
          >
            ▲
            <div style={{ position: 'absolute', left: '50%', top: '0', transform: 'translateX(1vw)', whiteSpace: 'nowrap', fontFamily: C.mono, fontSize: '0.9vw' }}>{pointer.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** Small packet that travels between two points of a `Stage` once, then disappears. */
export function Packet({ from, to, color = C.accent, label, duration = 0.9, delay = 0 }: { from: [string, string]; to: [string, string]; color?: string; label?: string; duration?: number; delay?: number }) {
  return (
    <motion.div
      initial={{ left: from[0], top: from[1], opacity: 0, scale: 0.6 }}
      animate={{ left: to[0], top: to[1], opacity: [0, 1, 1, 0], scale: 1 }}
      transition={{ duration, delay, ease: 'easeInOut', opacity: { duration, delay, times: [0, 0.1, 0.85, 1] } }}
      style={{ position: 'absolute', width: '2.2vw', height: '2.2vw', marginLeft: '-1.1vw', marginTop: '-1.1vw', borderRadius: 6, background: color, color: '#0f1626', display: 'grid', placeItems: 'center', fontFamily: C.mono, fontWeight: 700, fontSize: '0.9vw', zIndex: 4, boxShadow: `0 0 1vw ${color}` }}
    >
      {label}
    </motion.div>
  );
}

/** Explanation strip under a diagram. */
export function Note({ children, color = C.accent, k }: { children: ReactNode; color?: string; k?: string }) {
  return (
    <div style={{ marginTop: '1.2vw', padding: '0.8vw 1.2vw', borderLeft: `4px solid ${color}`, background: C.panel, borderRadius: '0 8px 8px 0', fontSize: '1.45vw', lineHeight: 1.45, color: '#fff' }}>
      {k && <span style={{ fontFamily: C.mono, fontSize: '1vw', fontWeight: 700, color, marginRight: '0.8vw', letterSpacing: '0.04em' }}>{k}</span>}
      {children}
    </div>
  );
}

/** Inline code-looking span. */
export function Mono({ children, color = C.accent }: { children: ReactNode; color?: string }) {
  return <span style={{ fontFamily: C.mono, fontSize: '0.92em', color }}>{children}</span>;
}

/** Straight line between two points of a `Stage`, in % of the stage (use inside an <svg> that fills it). */
export function Wire({ x1, y1, x2, y2, color = C.line, isActive }: { x1: number; y1: number; x2: number; y2: number; color?: string; isActive?: boolean }) {
  return (
    <motion.line
      initial={false}
      animate={{ x1, y1, x2, y2, stroke: color, opacity: isActive === false ? 0.15 : 1 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      strokeWidth={0.35}
      strokeDasharray="1.2 1"
      strokeLinecap="round"
    />
  );
}

/** Full-stage SVG layer in a 100×100 coordinate space (stretched), for wires. */
export function WireLayer({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', zIndex: 0 }}>
      {children}
    </svg>
  );
}
