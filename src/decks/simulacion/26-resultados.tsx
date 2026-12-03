import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Cálculo de resultados',
  seccion: 'Evento a evento',
  steps: 4,
  transition: 'slide',
  notes: 'Misma peluquería, con F llegando a las 24 (TA = 3, inventado para cerrar el ejemplo).',
};

const PEOPLE = [
  { id: 'A', arrive: 0, start: 0, leave: 6, color: '#4cc9f0' },
  { id: 'B', arrive: 4, start: 6, leave: 11, color: '#c77dff' },
  { id: 'C', arrive: 6, start: 11, leave: 14, color: '#ffd166' },
  { id: 'D', arrive: 13, start: 14, leave: 18, color: '#ff9f43' },
  { id: 'E', arrive: 18, start: 18, leave: 20, color: '#7affc9' },
  { id: 'F', arrive: 24, start: 24, leave: 27, color: '#f72585' },
] as const;

const MAX = 28;
const TF = 22;
const pct = (t: number) => `${(t / MAX) * 100}%`;
const STLL = PEOPLE.reduce((sum, person) => sum + person.arrive, 0);
const STS = PEOPLE.reduce((sum, person) => sum + person.leave, 0);

const NOTES = [
  ['RESULTADOS', 'PPS y PTO se calculan con acumuladores que se van sumando en el diagrama, sin guardar a cada persona.'],
  ['PERMANENCIA', 'Cada barra: espera (tenue) + atención (color). La permanencia es salida − llegada.'],
  ['PPS', 'En cada llegada STLL += T; en cada salida STS += T. Al final, PPS = (STS − STLL) / NT.'],
  ['PTO', 'Cuando sale el último (NS = 0) anoto ITO = T. Cuando llega el siguiente a un puesto vacío, STO += T − ITO.'],
  ['VACIAMIENTO', 'Todos los que entraron deben salir. TF se pregunta al final del bucle: F llega pasado TF y se lo deja entrar; luego TPLL = HV y solo hay salidas hasta NS = 0.'],
] as const;

export default function Resultados() {
  const step = useStep();
  const [key, text] = NOTES[step];

  return (
    <ThemedSlide theme={THEME} kicker="Resultados" title="PPS, PTO y vaciamiento" align="start">
      <div style={{ position: 'relative', marginTop: '1.2vw', marginLeft: '2.4vw' }}>
        {PEOPLE.map((person, index) => (
          <div key={person.id} style={{ position: 'relative', height: '2.2vw', marginBottom: '0.35vw' }}>
            <span style={{ position: 'absolute', left: '-2.2vw', fontFamily: C.mono, fontWeight: 700, color: person.color, fontSize: '1.1vw', lineHeight: '2.2vw' }}>{person.id}</span>
            <motion.div initial={false} animate={{ width: step >= 1 ? pct(person.start - person.arrive) : 0 }} transition={{ duration: 0.5, delay: index * 0.15 }} style={{ position: 'absolute', left: pct(person.arrive), height: '100%', background: person.color, opacity: 0.25, borderRadius: '6px 0 0 6px' }} />
            <motion.div initial={false} animate={{ width: step >= 1 ? pct(person.leave - person.start) : 0 }} transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }} style={{ position: 'absolute', left: pct(person.start), height: '100%', background: person.color, borderRadius: 6, color: '#0f1626', fontFamily: C.mono, fontSize: '0.85vw', fontWeight: 700, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
              {step >= 2 ? `${person.leave}−${person.arrive}=${person.leave - person.arrive}` : ''}
            </motion.div>
          </div>
        ))}
        <motion.div animate={{ opacity: step >= 3 ? 1 : 0 }} style={{ position: 'absolute', left: pct(20), width: pct(4), top: 0, bottom: 0, background: 'repeating-linear-gradient(45deg, rgb(255 107 107 / 0.35) 0 6px, transparent 6px 12px)', border: `1px dashed ${P.bad}`, borderRadius: 6 }}>
          <span style={{ position: 'absolute', top: '-1.4vw', left: 0, fontFamily: C.mono, fontSize: '0.85vw', color: P.bad, whiteSpace: 'nowrap' }}>ocioso 20→24</span>
        </motion.div>
        <motion.div animate={{ opacity: step >= 4 ? 1 : 0 }} style={{ position: 'absolute', left: pct(TF), top: '-0.6vw', bottom: '-0.6vw', width: 2, background: P.clock }}>
          <span style={{ position: 'absolute', bottom: '-1.5vw', left: '-1vw', fontFamily: C.mono, fontSize: '0.85vw', color: P.clock, whiteSpace: 'nowrap' }}>TF</span>
        </motion.div>
        <div style={{ position: 'relative', height: '1.4vw', borderTop: `1px solid ${C.line}` }}>
          {Array.from({ length: MAX / 4 + 1 }).map((_, index) => (
            <span key={index} style={{ position: 'absolute', left: pct(index * 4), transform: 'translateX(-50%)', fontFamily: C.mono, fontSize: '0.75vw', color: C.dim }}>{index * 4}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1vw', marginTop: '1vw' }}>
        <Formula color={P.result} style={{ fontSize: '1.2vw', opacity: step >= 2 ? 1 : 0.2 }}>PPS = (STS − STLL) / NT = ({STS} − {STLL}) / 6 = {((STS - STLL) / 6).toFixed(2)}</Formula>
        <Formula color={P.bad} style={{ fontSize: '1.2vw', opacity: step >= 3 ? 1 : 0.2 }}>PTO = STO · 100 / T = 4 · 100 / 27 = {(400 / 27).toFixed(1)}%</Formula>
      </div>
      <Note k={key} color={[C.accent, P.arrival, P.result, P.bad, P.clock][step]}>{text}</Note>
    </ThemedSlide>
  );
}
