import { motion } from 'motion/react';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * White page: ink text, one red accent, Sora + IBM Plex.
 * RAM uses the accent, disk uses ink, the network uses a muted blue.
 */
export const C = {
  bg: '#ffffff',
  ink: '#14120e',
  accent: '#e8482b',
  ram: '#e8482b',
  disk: '#14120e',
  net: '#2a6fdb',
  ok: '#2f9e54',
  bad: '#c62828',
  dim: '#6b665e',
  line: 'rgb(20 18 14 / 0.16)',
  panel: 'rgb(20 18 14 / 0.035)',
  code: '#0c1326',
  mono: "'IBM Plex Mono', ui-monospace, monospace",
  display: "'Sora', system-ui, sans-serif",
} as const;

const PAGE_VARS = {
  '--color-fondo': C.bg,
  '--color-fg': C.ink,
  '--color-muted': '#54504a',
  '--color-acento': C.accent,
  '--color-linea': C.line,
} as CSSProperties;

interface SlideProps {
  /** Section label shown in the header. */
  kicker?: string;
  title?: ReactNode;
  titleSize?: string;
  align?: 'center' | 'start';
  children?: ReactNode;
}

/** White slide with a header (name + section) and a heavy Sora title. */
export function Slide({ kicker, title, titleSize = 'var(--fs-title)', align = 'start', children }: SlideProps) {
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: C.bg, zIndex: 0 }} aria-hidden />
      <header className="s-head" style={{ ...PAGE_VARS, borderBottomColor: C.ink }}>
        <div className="brand" style={{ color: C.ink }}>
          <span style={{ width: '1.1vw', height: '1.1vw', background: C.accent, borderRadius: 3 }} />
          <span>RocksDB</span>
        </div>
        {kicker && <span className="head-meta" style={{ color: C.dim }}>{kicker}</span>}
      </header>
      <div className={`s-body${align === 'center' ? ' center' : ''}`} style={{ ...PAGE_VARS, color: C.ink, paddingTop: '2.2vw' }}>
        {title && <Title size={titleSize}>{title}</Title>}
        {children}
      </div>
    </>
  );
}

export function Title({ children, size = 'var(--fs-title)', color = C.ink }: { children: ReactNode; size?: string; color?: string }) {
  return <h2 className="display" style={{ margin: 0, fontSize: size, color }}>{children}</h2>;
}

export function Tag({ children, isAccent, style }: { children: ReactNode; isAccent?: boolean; style?: CSSProperties }) {
  return <span className={`chip${isAccent ? ' acento' : ''}`} style={style}>{children}</span>;
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div>
      <div style={{ fontFamily: C.display, fontWeight: 700, letterSpacing: '-0.035em', fontSize: 'clamp(40px, 5.6vw, 110px)', lineHeight: 0.95, color: C.accent }}>{value}</div>
      <div style={{ marginTop: '0.5em', fontSize: 'var(--fs-foot)', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.dim }}>{label}</div>
    </div>
  );
}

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

/** Positioned drawing area: children use absolute coordinates, so it scales with the slide. */
export function Stage({ height = '42vh', children, style }: { height?: string; children: ReactNode; style?: CSSProperties }) {
  return <div style={{ position: 'relative', width: '100%', height, marginTop: '1.4vw', ...style }}>{children}</div>;
}

interface BoxProps {
  label: ReactNode;
  sub?: ReactNode;
  color?: string;
  x?: string;
  y?: string;
  w?: string;
  h?: string;
  isDim?: boolean;
  isDead?: boolean;
  isDashed?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}

/** Labelled node (app, base, disco…). Animates its position when x/y change. */
export function Box({ label, sub, color = C.ink, x, y, w = '12vw', h, isDim, isDead, isDashed, children, style }: BoxProps) {
  const isPositioned = x !== undefined || y !== undefined;
  return (
    <motion.div
      initial={false}
      animate={{ opacity: isDead ? 0.55 : isDim ? 0.4 : 1, scale: isDead ? 0.97 : 1, left: x, top: y }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      style={{
        position: isPositioned ? 'absolute' : 'relative',
        width: w,
        height: h,
        boxSizing: 'border-box',
        padding: '0.7vw 0.9vw',
        borderRadius: 10,
        border: `2px ${isDashed ? 'dashed' : 'solid'} ${isDead ? C.bad : color}`,
        background: C.bg,
        color: C.ink,
        boxShadow: '0 0.4vw 0 rgb(20 18 14 / 0.08)',
        ...style,
      }}
    >
      <div style={{ fontFamily: C.display, fontWeight: 700, fontSize: '1.3vw', lineHeight: 1.15, letterSpacing: '-0.01em', color: isDead ? C.bad : color }}>{label}</div>
      {sub && <div style={{ fontFamily: C.mono, fontSize: '0.95vw', marginTop: '0.3vw', color: C.dim }}>{sub}</div>}
      {children}
    </motion.div>
  );
}

/** Small block that pops in: a key-value pair, a file, a message. */
export function Chip({ label, color, w = '3vw', h = '3vw', isGlowing }: { label?: ReactNode; color: string; w?: string; h?: string; isGlowing?: boolean }) {
  return (
    <motion.div
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      style={{
        width: w,
        height: h,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 6,
        background: color,
        color: '#fff',
        fontFamily: C.mono,
        fontWeight: 600,
        fontSize: '0.95vw',
        boxShadow: isGlowing ? `0 0 0 0.3vw ${color}33` : 'none',
      }}
    >
      {label}
    </motion.div>
  );
}

/** Small packet that travels between two points of a `Stage` once, then disappears. */
export function Packet({ from, to, color = C.accent, label, duration = 0.9 }: { from: [string, string]; to: [string, string]; color?: string; label?: string; duration?: number }) {
  return (
    <motion.div
      initial={{ left: from[0], top: from[1], opacity: 0, scale: 0.6 }}
      animate={{ left: to[0], top: to[1], opacity: [0, 1, 1, 0], scale: 1 }}
      transition={{ duration, ease: 'easeInOut', opacity: { duration, times: [0, 0.1, 0.85, 1] } }}
      style={{ position: 'absolute', width: '2vw', height: '2vw', marginLeft: '-1vw', marginTop: '-1vw', borderRadius: 5, background: color, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: C.mono, fontWeight: 600, fontSize: '0.8vw', zIndex: 4 }}
    >
      {label}
    </motion.div>
  );
}

/** Explanation strip under a diagram. */
export function Note({ children, color = C.accent, k }: { children: ReactNode; color?: string; k?: string }) {
  return (
    <motion.div
      key={k}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ marginTop: '1.2vw', padding: '0.8vw 1.2vw', borderLeft: `4px solid ${color}`, background: C.panel, fontSize: '1.4vw', lineHeight: 1.45, color: C.ink }}
    >
      {k && <span style={{ fontFamily: C.mono, fontSize: '1vw', fontWeight: 700, color, marginRight: '0.8vw', letterSpacing: '0.06em' }}>{k}</span>}
      {children}
    </motion.div>
  );
}

/** Inline code-looking span. */
export function Mono({ children, color = C.accent }: { children: ReactNode; color?: string }) {
  return <span style={{ fontFamily: C.mono, fontSize: '0.9em', color }}>{children}</span>;
}

/** List item with a `›//` marker. */
export function Bullet({ children, color = C.accent }: { children: ReactNode; color?: string }) {
  return (
    <div style={{ display: 'flex', gap: '0.8vw', alignItems: 'baseline', fontSize: '1.55vw', lineHeight: 1.45, margin: '0.55vw 0' }}>
      <span style={{ fontWeight: 600, color, flexShrink: 0 }}>›//</span>
      <span>{children}</span>
    </div>
  );
}

/** Bordered card with a coloured title. */
export function Feature({ title, color = C.accent, children }: { title: ReactNode; color?: string; children: ReactNode }) {
  return (
    <div style={{ height: '100%', boxSizing: 'border-box', padding: '1.2vw 1.4vw', borderRadius: 10, border: `2px solid ${C.ink}`, borderTop: `6px solid ${color}`, background: C.bg }}>
      <div style={{ fontFamily: C.display, fontWeight: 700, fontSize: '1.6vw', letterSpacing: '-0.02em', color, marginBottom: '0.5vw' }}>{title}</div>
      <div style={{ fontSize: '1.25vw', lineHeight: 1.5, color: '#3a3630' }}>{children}</div>
    </div>
  );
}
