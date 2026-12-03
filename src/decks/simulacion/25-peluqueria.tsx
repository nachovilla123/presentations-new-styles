import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Metric, P, Person, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Prueba de escritorio',
  seccion: 'Evento a evento',
  steps: 9,
  transition: 'slide',
  notes: 'Mirar las filas 2, 3 y 6: llega alguien y TPS no cambia (NS = 1 da falso). Filas 3 y 8: empate, gana la llegada.',
};

interface Row { ev: 'Inicio' | 'Llegada' | 'Salida'; T: number; NS: number; TPLL: number; TPS: number | null; chair: string | null; q: string[]; calc: string[]; ia: number; ta: number }

const IA = [4, 2, 7, 5, 6];
const TA = [6, 5, 3, 4, 2];

const ROWS: readonly Row[] = [
  { ev: 'Inicio', T: 0, NS: 0, TPLL: 0, TPS: null, chair: null, q: [], ia: 0, ta: 0, calc: ['T = 0, NS = 0', 'TPLL = 0 (el primero llega ya)', 'TPS = HV (nada agendado)'] },
  { ev: 'Llegada', T: 0, NS: 1, TPLL: 4, TPS: 6, chair: 'A', q: [], ia: 1, ta: 1, calc: ['TPLL = 0 + IA(4) = 4', 'NS = 0 + 1 = 1 → estaba libre, A se atiende', 'TPS = 0 + TA(6) = 6'] },
  { ev: 'Llegada', T: 4, NS: 2, TPLL: 6, TPS: 6, chair: 'A', q: ['B'], ia: 2, ta: 1, calc: ['¿TPLL 4 ≤ TPS 6? Sí → llegada', 'TPLL = 4 + IA(2) = 6', 'NS = 2 → B espera, TPS no cambia'] },
  { ev: 'Llegada', T: 6, NS: 3, TPLL: 13, TPS: 6, chair: 'A', q: ['B', 'C'], ia: 3, ta: 1, calc: ['¿TPLL 6 ≤ TPS 6? Sí (empate: gana la llegada)', 'TPLL = 6 + IA(7) = 13', 'NS = 3 → C espera, TPS no cambia'] },
  { ev: 'Salida', T: 6, NS: 2, TPLL: 13, TPS: 11, chair: 'B', q: ['C'], ia: 3, ta: 2, calc: ['¿TPLL 13 ≤ TPS 6? No → salida', 'NS = 3 − 1 = 2', 'NS ≥ 1 → entra B: TPS = 6 + TA(5) = 11'] },
  { ev: 'Salida', T: 11, NS: 1, TPLL: 13, TPS: 14, chair: 'C', q: [], ia: 3, ta: 3, calc: ['¿TPLL 13 ≤ TPS 11? No → salida', 'NS = 2 − 1 = 1', 'NS ≥ 1 → entra C: TPS = 11 + TA(3) = 14'] },
  { ev: 'Llegada', T: 13, NS: 2, TPLL: 18, TPS: 14, chair: 'C', q: ['D'], ia: 4, ta: 3, calc: ['¿TPLL 13 ≤ TPS 14? Sí → llegada', 'TPLL = 13 + IA(5) = 18', 'NS = 2 → D espera, TPS no cambia'] },
  { ev: 'Salida', T: 14, NS: 1, TPLL: 18, TPS: 18, chair: 'D', q: [], ia: 4, ta: 4, calc: ['¿TPLL 18 ≤ TPS 14? No → salida', 'NS = 2 − 1 = 1', 'NS ≥ 1 → entra D: TPS = 14 + TA(4) = 18'] },
  { ev: 'Llegada', T: 18, NS: 2, TPLL: 24, TPS: 18, chair: 'D', q: ['E'], ia: 5, ta: 4, calc: ['¿TPLL 18 ≤ TPS 18? Sí (empate: gana la llegada)', 'TPLL = 18 + IA(6) = 24', 'NS = 1 + 1 = 2 → E espera, TPS no cambia'] },
  { ev: 'Salida', T: 18, NS: 1, TPLL: 24, TPS: 20, chair: 'E', q: [], ia: 5, ta: 5, calc: ['¿TPLL 24 ≤ TPS 18? No → salida', 'NS = 2 − 1 = 1', 'NS ≥ 1 → entra E: TPS = 18 + TA(2) = 20'] },
];

const PERSON_COLORS: Record<string, string> = { A: '#4cc9f0', B: '#c77dff', C: '#ffd166', D: '#ff9f43', E: '#7affc9' };
const MAX = 26;
const pct = (t: number) => `${(t / MAX) * 100}%`;
const show = (value: number | null) => (value === null ? 'HV' : value);

function Numbers({ label, values, used, color }: { label: string; values: number[]; used: number; color: string }) {
  return (
    <div style={{ display: 'flex', gap: '0.35vw', alignItems: 'center', fontFamily: C.mono, fontSize: '1.25vw' }}>
      <span style={{ color: C.dim, width: '2.2vw' }}>{label}</span>
      {values.map((value, index) => (
        <motion.span key={index} animate={{ opacity: index < used ? 0.3 : 1, scale: index === used - 1 ? [1.4, 1] : 1 }} style={{ padding: '0.1vw 0.5vw', borderRadius: 5, border: `1px solid ${color}`, color, textDecoration: index < used ? 'line-through' : 'none' }}>{value}</motion.span>
      ))}
    </div>
  );
}

export default function Peluqueria() {
  const step = Math.min(useStep(), ROWS.length - 1);
  const row = ROWS[step];
  const previous = step > 0 ? ROWS[step - 1] : null;
  const changed = (key: 'T' | 'NS' | 'TPLL' | 'TPS') => previous !== null && previous[key] !== row[key];
  const evColor = row.ev === 'Llegada' ? P.arrival : row.ev === 'Salida' ? P.exit : C.dim;
  const visited = [...new Set(ROWS.slice(1, step + 1).map((entry) => entry.T))];

  return (
    <ThemedSlide theme={THEME} kicker="Peluquería · 1 sillón" title="Prueba de escritorio, fila por fila" align="start">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2vw', marginTop: '0.8vw' }}>
        <motion.span key={step} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ padding: '0.3vw 1vw', borderRadius: 8, background: evColor, color: '#0f1626', fontFamily: C.mono, fontWeight: 700, fontSize: '1.2vw' }}>
          {step === 0 ? 'INICIO' : `FILA ${step} · ${row.ev.toUpperCase()}`}
        </motion.span>
        <Numbers label="IA" values={IA} used={row.ia} color={P.arrival} />
        <Numbers label="TA" values={TA} used={row.ta} color={P.exit} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr) 1.7fr', gap: '0.8vw', marginTop: '1vw' }}>
        <Metric label="T (reloj)" value={row.T} color={P.clock} isChanged={changed('T')} />
        <Metric label="NS (en el sistema)" value={row.NS} color={P.state} isChanged={changed('NS')} />
        <Metric label="TPLL" value={row.TPLL} color={P.arrival} isChanged={changed('TPLL')} />
        <Metric label="TPS" value={show(row.TPS)} color={P.exit} isChanged={changed('TPS')} />
        <LayoutGroup>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1vw', border: `2px solid ${C.line}`, borderRadius: 10, padding: '0.5vw 0.9vw' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: C.mono, fontSize: '0.8vw', color: C.dim }}>SILLÓN</div>
              <div style={{ width: '3.4vw', height: '3.4vw', borderRadius: 10, border: `2px dashed ${P.state}`, display: 'grid', placeItems: 'center', marginTop: '0.2vw' }}>
                <AnimatePresence mode="popLayout">{row.chair && <Person key={row.chair} id={row.chair} color={PERSON_COLORS[row.chair]} />}</AnimatePresence>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: C.mono, fontSize: '0.8vw', color: C.dim }}>FILA DE ESPERA</div>
              <div style={{ display: 'flex', gap: '0.4vw', marginTop: '0.2vw', minHeight: '3.4vw', alignItems: 'center' }}>
                <AnimatePresence mode="popLayout">{row.q.map((id) => <Person key={id} id={id} color={PERSON_COLORS[id]} />)}</AnimatePresence>
                {row.q.length === 0 && <span style={{ color: C.dim, fontSize: '0.95vw' }}>nadie</span>}
              </div>
            </div>
          </div>
        </LayoutGroup>
      </div>

      <div style={{ position: 'relative', height: '9.5vw', margin: '2vw 1vw 0' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: C.line }} />
        {Array.from({ length: MAX / 2 + 1 }).map((_, index) => (
          <span key={index} style={{ position: 'absolute', left: pct(index * 2), top: '50%', transform: 'translateX(-50%)', marginTop: '0.5vw', fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>{index * 2}</span>
        ))}
        {visited.map((t) => <div key={t} style={{ position: 'absolute', left: pct(t), top: '50%', width: '0.6vw', height: '0.6vw', margin: '-0.3vw 0 0 -0.3vw', borderRadius: '50%', background: C.dim }} />)}
        <motion.div animate={{ left: pct(row.TPLL) }} transition={{ type: 'spring', stiffness: 140, damping: 18 }} style={{ position: 'absolute', top: 0, height: '45%', width: 2, background: P.arrival }}>
          <span style={{ position: 'absolute', top: '-0.4vw', left: '0.4vw', fontFamily: C.mono, fontSize: '1.15vw', fontWeight: 700, color: P.arrival, whiteSpace: 'nowrap' }}>TPLL={row.TPLL}</span>
        </motion.div>
        <motion.div animate={{ left: pct(row.TPS ?? MAX), opacity: row.TPS === null ? 0.3 : 1 }} transition={{ type: 'spring', stiffness: 140, damping: 18 }} style={{ position: 'absolute', top: '55%', height: '45%', width: 2, background: P.exit }}>
          <span style={{ position: 'absolute', bottom: '-0.2vw', left: '0.4vw', fontFamily: C.mono, fontSize: '1.15vw', fontWeight: 700, color: P.exit, whiteSpace: 'nowrap' }}>TPS={show(row.TPS)}</span>
        </motion.div>
        <motion.div animate={{ left: pct(row.T) }} transition={{ type: 'spring', stiffness: 140, damping: 18 }} style={{ position: 'absolute', top: '50%', width: '1.3vw', height: '1.3vw', margin: '-0.65vw 0 0 -0.65vw', borderRadius: '50%', background: P.clock, boxShadow: `0 0 1.2vw ${P.clock}` }} />
      </div>

      <div style={{ marginTop: '1.4vw', padding: '0.7vw 1.1vw', borderLeft: `4px solid ${evColor}`, background: C.panel, borderRadius: '0 8px 8px 0' }}>
        {row.calc.map((line, index) => (
          <motion.div key={`${step}-${index}`} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + index * 0.25 }} style={{ fontFamily: C.mono, fontSize: '1.35vw', lineHeight: 1.6 }}>
            {line}
          </motion.div>
        ))}
      </div>
    </ThemedSlide>
  );
}
