import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Avance del tiempo', seccion: 'Evento a evento', steps: 2, transition: 'slide' };

const END = 20;
const EVENTS = [2.3, 3.6, 9.2, 9.7, 16.4] as const;
const PERIOD = END + 4;
const x = (t: number) => `${(t / END) * 100}%`;

function Track({ title, color, cursor, iterations, empties, children }: { title: string; color: string; cursor: number; iterations: number; empties?: number; children?: ReactNode }) {
  return (
    <div style={{ marginTop: '1.4vw' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: C.mono, fontSize: '1vw' }}>
        <span style={{ color, fontWeight: 700 }}>{title}</span>
        <span style={{ color: C.dim }}>iteraciones: <b style={{ color: '#fff' }}>{iterations}</b>{empties !== undefined && <> · vacías: <b style={{ color: P.bad }}>{empties}</b></>}</span>
      </div>
      <div style={{ position: 'relative', height: '5vw', marginTop: '0.6vw' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: C.line }} />
        {children}
        {EVENTS.map((t) => (
          <div key={t} style={{ position: 'absolute', left: x(t), top: '50%', width: '1.3vw', height: '1.3vw', marginLeft: '-0.65vw', marginTop: '-0.65vw', borderRadius: '50%', background: P.arrival, boxShadow: cursor >= t ? `0 0 1vw ${P.arrival}` : 'none', opacity: cursor >= t ? 1 : 0.45 }} />
        ))}
        <motion.div animate={{ left: x(Math.min(cursor, END)) }} transition={{ type: 'spring', stiffness: 160, damping: 20 }} style={{ position: 'absolute', top: 0, bottom: 0, width: 3, marginLeft: -1.5, background: color, boxShadow: `0 0 1vw ${color}` }}>
          <span style={{ position: 'absolute', top: '-1.3vw', left: '0.4vw', fontFamily: C.mono, fontSize: '0.9vw', color, whiteSpace: 'nowrap' }}>T={Math.min(cursor, END).toFixed(1).replace('.0', '')}</span>
        </motion.div>
      </div>
    </div>
  );
}

export default function AvanceTiempo() {
  const tick = useTick(500) % PERIOD;
  const dtCursor = Math.min(tick, END);
  const dtEmpties = Array.from({ length: dtCursor }, (_, index) => index).filter((start) => !EVENTS.some((t) => t >= start && t < start + 1)).length;
  const eaeIndex = Math.min(tick, EVENTS.length);
  const eaeCursor = eaeIndex === 0 ? 0 : EVENTS[eaeIndex - 1];

  return (
    <ThemedSlide theme={THEME} kicker="Metodologías de avance del tiempo" title="Paso fijo o salto al próximo evento" align="start">
      <Track title="Δt CONSTANTE · avanza de a 1" color={C.accent} cursor={dtCursor} iterations={dtCursor} empties={dtEmpties}>
        {Array.from({ length: END + 1 }).map((_, t) => (
          <div key={t} style={{ position: 'absolute', left: x(t), top: '35%', height: '30%', width: 1, background: C.line }} />
        ))}
      </Track>
      <Track title="EVENTO A EVENTO · salta al próximo" color={P.state} cursor={eaeCursor} iterations={eaeIndex} />
      <Step at={1} effect="rise">
        <Note k="Δt" color={C.accent}>En cada Δt pueden ocurrir varios eventos, uno o ninguno. Recorre también los intervalos vacíos.</Note>
      </Step>
      <Step at={2} effect="rise">
        <Note k="EaE" color={P.state}>Intervalos irregulares: el reloj va directo al instante del próximo evento. Con 5 eventos, 5 iteraciones.</Note>
      </Step>
    </ThemedSlide>
  );
}
