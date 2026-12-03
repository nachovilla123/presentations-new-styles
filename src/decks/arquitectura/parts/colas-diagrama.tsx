import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { C, PALETTE } from './ui';

const MSG_COLORS = [PALETTE.blue, PALETTE.pink, PALETTE.green, PALETTE.purple, PALETTE.orange, PALETTE.teal] as const;

export function msgColor(id: number): string {
  return MSG_COLORS[id % MSG_COLORS.length];
}

/** Message chip inside a queue. Animates in/out with layout so the queue visibly shifts. */
export function Msg({ id, size = '2.6vw', isFaded, isRetry, isLayout = true }: { id: number; size?: string; isFaded?: boolean; isRetry?: boolean; isLayout?: boolean }) {
  return (
    <motion.div
      layout={isLayout}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: isFaded ? 0.35 : 1 }}
      exit={{ scale: 0, opacity: 0, x: 30 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      style={{ width: size, height: size, flexShrink: 0, borderRadius: 6, background: msgColor(id), color: '#0f1626', display: 'grid', placeItems: 'center', fontFamily: C.mono, fontWeight: 700, fontSize: '0.9vw', outline: isRetry ? `3px solid ${PALETTE.red}` : 'none', outlineOffset: 2 }}
    >
      m{id}
    </motion.div>
  );
}

/** Horizontal tube that holds messages: newest enter on the left, oldest leave on the right (FIFO). */
export function QueueTube({ ids, retries, label = 'COLA', x, y, w, h = '7vw', color = C.accent, children }: { ids: readonly number[]; retries?: ReadonlySet<number>; label?: string; x: string; y: string; w: string; h?: string; color?: string; children?: ReactNode }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h }}>
      <div style={{ position: 'absolute', top: '-1.5vw', width: '100%', textAlign: 'center', fontFamily: C.mono, fontSize: '0.9vw', fontWeight: 700, color, letterSpacing: '0.1em' }}>{label}</div>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '3.5vw / 50%', border: `3px solid ${color}`, background: 'rgb(255 209 102 / 0.08)', display: 'flex', flexDirection: 'row-reverse', alignItems: 'center', gap: '0.4vw', padding: '0 1.4vw', overflow: 'hidden', boxSizing: 'border-box' }}>
        <AnimatePresence mode="popLayout">
          {ids.map((id) => <Msg key={id} id={id} isRetry={retries?.has(id)} />)}
        </AnimatePresence>
      </div>
      {children}
    </div>
  );
}
