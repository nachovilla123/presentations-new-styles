import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { MaskWords } from '../../../deck';
import { ThemedSlide } from '../../../kit';
import { C } from '../../kafka/parts/ui';

// Diagram primitives are shared with the Kafka and Arquitectura decks so all three look the same.
export { Box, C, Mono, Note, Packet, Stage, useTick, Wire, WireLayer } from '../../kafka/parts/ui';
export { CompareTable, FlipCard } from '../../arquitectura/parts/ui';

/** Main theme of the deck and the one used for section breaks. */
export const THEME = 'particles' as const;
export const COVER_THEME = 'glass' as const;
export const CUT_THEME = 'synthwave' as const;

/** One colour per concept, used the same way in every slide. */
export const P = {
  arrival: '#4cc9f0', // llegada, TPLL
  exit: '#ff6b6b', // salida, TPS
  clock: '#ffd166', // reloj T
  state: '#7affc9', // variables de estado (NS, TC, stock)
  control: '#c77dff', // variables de control
  result: '#ff9f43', // variables de resultado
  data: '#4cc9f0', // datos / fdp
  ok: '#7affc9',
  bad: '#ff6b6b',
} as const;

interface SectionCutProps {
  kicker: string;
  title: string;
  lead?: string;
  topics?: readonly string[];
}

/** Section break: neon synthwave slide with a big title. */
export function SectionCut({ kicker, title, lead, topics = [] }: SectionCutProps) {
  return (
    <ThemedSlide theme={CUT_THEME} kicker={kicker} title={<MaskWords text={title} delay={0.25} />}>
      {lead && <p className="sub reveal mt-m" style={{ maxWidth: '46ch' }}>{lead}</p>}
      {topics.length > 0 && (
        <div className="chips reveal mt-m">
          {topics.map((topic) => <span key={topic} className="chip">{topic}</span>)}
        </div>
      )}
    </ThemedSlide>
  );
}

/** Monospace formula strip with an accent bar. */
export function Formula({ children, color = C.accent, style }: { children: ReactNode; color?: string; style?: CSSProperties }) {
  return (
    <div style={{ fontFamily: C.mono, fontSize: '1.5vw', padding: '0.6vw 1.1vw', borderLeft: `4px solid ${color}`, background: C.panel, borderRadius: '0 8px 8px 0', color: '#fff', ...style }}>
      {children}
    </div>
  );
}

/** Labelled value that flashes when it changes (T, NS, TPLL…). */
export function Metric({ label, value, color = '#fff', isChanged, sub }: { label: string; value: ReactNode; color?: string; isChanged?: boolean; sub?: string }) {
  return (
    <motion.div
      animate={{ borderColor: isChanged ? color : C.line, background: isChanged ? 'rgb(255 255 255 / 0.12)' : C.panel }}
      transition={{ duration: 0.35 }}
      style={{ border: '2px solid', borderRadius: 10, padding: '0.5vw 0.9vw' }}
    >
      <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>{label}</div>
      <motion.div key={String(value)} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ fontFamily: C.mono, fontWeight: 700, fontSize: '2vw', color }}>
        {value}
      </motion.div>
      {sub && <div style={{ fontSize: '0.8vw', color: C.dim }}>{sub}</div>}
    </motion.div>
  );
}

/** Small round person token (A, B, C…) that animates between places with a shared layout id. */
export function Person({ id, color = P.arrival, size = '2.6vw', isFaded }: { id: string; color?: string; size?: string; isFaded?: boolean }) {
  return (
    <motion.div
      layoutId={`person-${id}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1, opacity: isFaded ? 0.3 : 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      style={{ width: size, height: size, borderRadius: '50%', background: color, color: '#0f1626', display: 'grid', placeItems: 'center', fontFamily: C.mono, fontWeight: 700, fontSize: '1.1vw', flexShrink: 0 }}
    >
      {id}
    </motion.div>
  );
}

/** Tiny caption under a diagram. */
export function Hint({ children }: { children: ReactNode }) {
  return <p style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, margin: '0.8vw 0 0' }}>{children}</p>;
}
