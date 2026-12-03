import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Duraciones y horas', seccion: 'Evento a evento', steps: 3, transition: 'slide' };

const W = 30; // minutes shown on the clock line
const pct = (t: number) => `${(t / W) * 100}%`;

/** Vertical tick with a centred label above (or below) the clock line. */
function Marker({ t, label, color, isBelow }: { t: number; label: string; color: string; isBelow?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, left: pct(t) }}
      animate={{ opacity: 1, left: pct(t) }}
      style={{ position: 'absolute', top: isBelow ? '50%' : 0, height: '50%', width: '10vw', marginLeft: '-5vw', display: 'flex', flexDirection: isBelow ? 'column-reverse' : 'column', alignItems: 'center' }}
    >
      <div style={{ fontFamily: C.mono, fontSize: '1vw', fontWeight: 700, color, whiteSpace: 'nowrap' }}>{label}</div>
      <div style={{ flex: 1, width: 2, background: color }} />
    </motion.div>
  );
}

/** Duration bar that grows from `from` along the clock line. */
function Span({ from, length, label, isBelow }: { from: number; length: number; label: string; isBelow?: boolean }) {
  return (
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: pct(length) }}
      transition={{ duration: 0.8 }}
      style={{ position: 'absolute', left: pct(from), top: isBelow ? 'calc(50% + 0.5vw)' : 'calc(50% - 1.9vw)', height: '1.4vw', background: P.result, borderRadius: 4, overflow: 'hidden', color: '#0f1626', fontFamily: C.mono, fontSize: '0.85vw', fontWeight: 700, lineHeight: '1.4vw', textAlign: 'center', whiteSpace: 'nowrap' }}
    >
      {label}
    </motion.div>
  );
}

const NOTES = [
  ['DOS TIPOS', 'Confundir duraciones con horas es el error más común. Las duraciones dicen cuánto tarda; las horas, cuándo pasa.'],
  ['TPLL = T + IA', 'Son las 10 (T). El próximo llega en 4 minutos (IA, sorteado). Entonces llega a las 14 (TPLL).'],
  ['TPS = T + TA', 'Empieza a atenderse a las 10 y el corte dura 6 (TA). Se va a las 16 (TPS). El TA se conoce recién cuando empieza la atención.'],
  ['HV', 'High Value: un número gigante que significa «nunca». Si nadie se está atendiendo, TPS = HV y el próximo evento es sí o sí una llegada.'],
] as const;

export default function Siglas() {
  const step = useStep();
  const [key, text] = NOTES[step];

  return (
    <ThemedSlide theme={THEME} kicker="Glosario" title="Duraciones vs. horas del reloj" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5vw', marginTop: '1.4vw' }}>
        <div className="card" style={{ borderTop: `3px solid ${P.result}` }}>
          <span className="c-title" style={{ color: P.result }}>Duraciones · cuánto tarda</span>
          <span className="c-body"><b>IA</b> intervalo entre arribos · <b>TA</b> tiempo de atención. Se sortean de una fdp.</span>
        </div>
        <div className="card" style={{ borderTop: `3px solid ${P.clock}` }}>
          <span className="c-title" style={{ color: P.clock }}>Horas · cuándo pasa</span>
          <span className="c-body"><b>T</b> reloj · <b>TPLL</b> próx. llegada · <b>TPS</b> próx. salida · <b>TF</b> fin.</span>
        </div>
      </div>
      <div style={{ position: 'relative', height: '10vw', marginTop: '1.4vw' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: C.line }} />
        {Array.from({ length: W / 2 + 1 }).map((_, index) => (
          <span key={index} style={{ position: 'absolute', left: pct(index * 2), top: '50%', width: '2vw', marginLeft: '-1vw', textAlign: 'center', fontFamily: C.mono, fontSize: '0.75vw', color: C.dim, marginTop: '2.2vw' }}>{index * 2}</span>
        ))}
        {step >= 1 && <Span from={10} length={4} label="IA = 4" />}
        {step >= 2 && <Span from={10} length={6} label="TA = 6" isBelow />}
        <Marker t={10} label="T = 10" color={P.clock} />
        {step >= 1 && <Marker t={14} label="TPLL = 14" color={P.arrival} />}
        {step >= 2 && <Marker t={16} label="TPS = 16" color={P.exit} isBelow />}
        {step >= 3 && <Marker t={W} label="HV → ∞" color={C.dim} isBelow />}
      </div>
      <div style={{ display: 'flex', gap: '1vw', marginTop: '1.6vw' }}>
        <Formula color={P.arrival} style={{ flex: 1, opacity: step >= 1 ? 1 : 0.25 }}>TPLL = T + IA</Formula>
        <Formula color={P.exit} style={{ flex: 1, opacity: step >= 2 ? 1 : 0.25 }}>TPS = T + TA</Formula>
        <Formula color={C.dim} style={{ flex: 1, opacity: step >= 3 ? 1 : 0.25 }}>NS = 0 ⇒ TPS = HV</Formula>
      </div>
      <Note k={key} color={[C.accent, P.arrival, P.exit, C.accent][step]}>{text}</Note>
    </ThemedSlide>
  );
}
