import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Tiempo comprometido',
  seccion: 'Variantes',
  steps: 6,
  transition: 'slide',
  notes: 'Remisería: se sabe el TA desde que llama el cliente. TC solo sube. Pista para reconocerlo: «el tiempo de atención se conoce desde la llegada».',
};

const CALLS = [
  { T: 0, TA: 5 }, { T: 3, TA: 4 }, { T: 7, TA: 2 }, { T: 14, TA: 3 }, { T: 15, TA: 6 }, { T: 24, TA: 2 },
] as const;
const COLORS = ['#4cc9f0', '#c77dff', '#ffd166', '#ff9f43', '#f72585', '#7affc9'];

interface Row { T: number; TA: number; before: number; start: number; after: number; idle: number; wait: number }
const ROWS: Row[] = [];
CALLS.reduce((tc, call) => {
  const start = Math.max(call.T, tc);
  const after = start + call.TA;
  ROWS.push({ ...call, before: tc, start, after, idle: Math.max(0, call.T - tc), wait: Math.max(0, tc - call.T) });
  return after;
}, 0);

const MAX = 28;
const pct = (t: number) => `${(t / MAX) * 100}%`;

export default function TiempoComprometido() {
  const step = useStep();
  const shown = ROWS.slice(0, step);
  const current = step > 0 ? ROWS[step - 1] : null;
  const tc = current ? current.after : 0;

  return (
    <ThemedSlide theme={THEME} kicker="Remisería · 1 remisero" title="TC: el reloj del puesto que solo sube" align="start">
      <div style={{ position: 'relative', height: '9vw', marginTop: '2vw' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '30%', height: '2.6vw', borderRadius: 8, border: `1px solid ${C.line}` }} />
        {shown.map((row, index) => (
          <motion.div key={index} initial={{ width: 0 }} animate={{ width: pct(row.TA) }} transition={{ duration: 0.6, delay: 0.3 }} style={{ position: 'absolute', left: pct(row.start), top: '30%', height: '2.6vw', background: COLORS[index], borderRadius: 6, display: 'grid', placeItems: 'center', fontFamily: C.mono, fontSize: '0.9vw', fontWeight: 700, color: '#0f1626', overflow: 'hidden' }}>
            TA {row.TA}
          </motion.div>
        ))}
        {shown.filter((row) => row.idle > 0).map((row) => (
          <motion.div key={`idle-${row.T}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', left: pct(row.before), width: pct(row.idle), top: '30%', height: '2.6vw', background: 'repeating-linear-gradient(45deg, rgb(255 107 107 / 0.4) 0 5px, transparent 5px 10px)', borderRadius: 6 }} />
        ))}
        {shown.map((row, index) => (
          <motion.div key={`call-${index}`} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ position: 'absolute', left: pct(row.T), top: 0, transform: 'translateX(-50%)', fontSize: '1.2vw', color: COLORS[index] }}>☎</motion.div>
        ))}
        <motion.div animate={{ left: pct(tc) }} transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.3 }} style={{ position: 'absolute', top: '22%', height: '4.2vw', width: 3, background: P.state, boxShadow: `0 0 1vw ${P.state}` }}>
          <span style={{ position: 'absolute', bottom: '-1.6vw', left: '-1vw', fontFamily: C.mono, fontSize: '1vw', fontWeight: 700, color: P.state, whiteSpace: 'nowrap' }}>TC={tc}</span>
        </motion.div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '-1vw' }}>
          {Array.from({ length: MAX / 4 + 1 }).map((_, index) => (
            <span key={index} style={{ position: 'absolute', left: pct(index * 4), transform: 'translateX(-50%)', fontFamily: C.mono, fontSize: '0.75vw', color: C.dim }}>{index * 4}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4vw', marginTop: '2.2vw' }}>
        <div style={{ fontFamily: C.mono, fontSize: '1.15vw', lineHeight: 1.7, padding: '0.6vw 1vw', background: C.panel, borderRadius: 10, minHeight: '7vw' }}>
          {current ? (
            <motion.div key={step} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
              <div>Llamada en T = {current.T}, TA = {current.TA} (conocido ya)</div>
              {current.T >= current.before ? (
                <div style={{ color: P.bad }}>T ≥ TC({current.before}) → libre · ocioso {current.idle} · TC = T + TA = {current.after}</div>
              ) : (
                <div style={{ color: P.arrival }}>T {'<'} TC({current.before}) → espera {current.wait} · TC = TC + TA = {current.after}</div>
              )}
              <div style={{ color: C.dim }}>permanencia = TC − T = {current.after - current.T}</div>
            </motion.div>
          ) : (
            <div style={{ color: C.dim }}>TC = 0 · todavía no llamó nadie</div>
          )}
        </div>
        <div style={{ display: 'grid', gap: '0.6vw', alignContent: 'start' }}>
          <Formula color={P.state}>TC = max(T, TC) + TA</Formula>
          <Formula color={C.dim} style={{ fontSize: '1.1vw' }}>TEI: Llegada → EFNC Llegada · sin EFC</Formula>
        </div>
      </div>
      <Note k="UN SOLO EVENTO" color={P.state}>No hay salidas: el estado es TC, que solo sube. No hace falta vaciamiento: la permanencia es TC − T en el momento de la llamada.</Note>
    </ThemedSlide>
  );
}
