import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Tabla de Eventos Independientes', seccion: 'Evento a evento', steps: 4, transition: 'slide' };

const COLS = '1fr 1fr 1fr 1.2fr';

function Cell({ children, at, step, color = '#fff', isHead }: { children: ReactNode; at: number; step: number; color?: string; isHead?: boolean }) {
  const isShown = step >= at;
  return (
    <motion.div
      animate={{ opacity: isShown ? 1 : 0, scale: isShown ? 1 : 0.85, boxShadow: step === at ? `0 0 1.4vw ${color}` : '0 0 0 transparent' }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{ padding: '0.9vw 1vw', borderRadius: 10, border: `2px solid ${isHead ? 'transparent' : color}`, background: isHead ? 'transparent' : C.panel, fontFamily: C.mono, fontWeight: 700, fontSize: isHead ? '1.05vw' : '1.45vw', color: isHead ? C.dim : color, textAlign: 'center' }}
    >
      {children}
    </motion.div>
  );
}

const NOTES = [
  ['TEI', 'Una fila por evento independiente. Responde: cuando ocurre este evento, ¿qué anoto en la agenda (TEF)?'],
  ['EFNC', 'Evento Futuro No Condicionado: lo anoto siempre. Cada llegada anota la próxima llegada, porque IA es un dato.'],
  ['EFC', 'Evento Futuro Condicionado: solo si se cumple la condición. Si al llegar NS = 1, el puesto estaba libre: sorteo TA y anoto la salida.'],
  ['SALIDA', 'Al salir alguien, si NS ≥ 1 queda gente: pasa el siguiente y anoto su salida. Si no, TPS = HV.'],
  ['SIN EFNC', 'Una salida no determina otra salida (depende del TA), y la próxima llegada ya estaba anotada desde la llegada anterior.'],
] as const;

export default function Tei() {
  const step = useStep();
  const [key, text] = NOTES[step];
  return (
    <ThemedSlide theme={THEME} kicker="1 puesto · 1 cola" title="La TEI, celda por celda" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: '0.7vw', marginTop: '1.8vw' }}>
        {['EVENTO', 'EFNC', 'EFC', 'CONDICIÓN'].map((head) => <Cell key={head} at={0} step={step} isHead>{head}</Cell>)}
        <Cell at={0} step={step} color={P.arrival}>Llegada</Cell>
        <Cell at={1} step={step} color={P.arrival}>Llegada</Cell>
        <Cell at={2} step={step} color={P.exit}>Salida</Cell>
        <Cell at={2} step={step} color={P.state}>NS = 1</Cell>
        <Cell at={0} step={step} color={P.exit}>Salida</Cell>
        <Cell at={4} step={step} color={C.dim}>—</Cell>
        <Cell at={3} step={step} color={P.exit}>Salida</Cell>
        <Cell at={3} step={step} color={P.state}>NS ≥ 1</Cell>
      </div>
      <motion.div animate={{ opacity: step >= 1 ? 1 : 0 }} style={{ display: 'flex', gap: '1.5vw', marginTop: '1.2vw', fontFamily: C.mono, fontSize: '1.05vw', color: C.dim }}>
        <span>TEF (agenda) → <b style={{ color: P.arrival }}>TPLL</b> · <b style={{ color: P.exit }}>TPS</b></span>
        <span>una variable por cada evento futuro</span>
      </motion.div>
      <Note k={key} color={[C.accent, P.arrival, P.exit, P.exit, C.accent][step]}>{text}</Note>
    </ThemedSlide>
  );
}
