import { motion } from 'motion/react';
import { Fragment } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Clasificación de modelos', seccion: 'Fundamentos', steps: 3, transition: 'slide' };

/** Tiny trace: deterministic is a clean line, stochastic wobbles and changes every tick. */
function Trace({ isRandom, isDynamic, tick }: { isRandom: boolean; isDynamic: boolean; tick: number }) {
  const points = Array.from({ length: 21 }, (_, index) => {
    const x = index * 5;
    const base = isDynamic ? 80 - index * 3 : 50;
    const noise = isRandom ? Math.sin(index * 1.7 + tick * 2.3) * 9 + Math.cos(index * 3.1 + tick) * 6 : 0;
    return `${x},${base + noise}`;
  });
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '5vw', overflow: 'visible' }}>
      <motion.polyline animate={{ points: points.join(' ') }} transition={{ duration: 0.6 }} fill="none" stroke={isRandom ? P.result : P.arrival} strokeWidth={3} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const CELLS = [
  { row: 'Determinístico', col: 'Estático', isRandom: false, isDynamic: false },
  { row: 'Determinístico', col: 'Dinámico', isRandom: false, isDynamic: true },
  { row: 'Estocástico', col: 'Estático', isRandom: true, isDynamic: false },
  { row: 'Estocástico', col: 'Dinámico', isRandom: true, isDynamic: true },
] as const;

const NOTES = [
  ['DOS PREGUNTAS', '¿Hay azar en el modelo? ¿Importa el paso del tiempo? Cada respuesta parte el plano en dos.'],
  ['AZAR', 'Determinístico: nada es al azar, se resuelve analíticamente (Investigación Operativa). Estocástico: al menos una característica viene dada por una fdp.'],
  ['TIEMPO', 'Estático: el sistema en equilibrio, sin tiempo explícito. Dinámico: muestra la evolución del sistema de principio a fin.'],
  ['LA MATERIA', 'Nos interesan los estocásticos y dinámicos: con azar y con evolución temporal. Para ellos la simulación es el método más atractivo.'],
] as const;

export default function Modelos() {
  const step = useStep();
  const tick = useTick(900);
  const [key, text] = NOTES[step];

  return (
    <ThemedSlide theme={THEME} kicker="Clasificación de los modelos" title="Azar × tiempo" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '10vw 1fr 1fr', gridTemplateRows: 'auto 1fr 1fr', gap: '0.8vw', marginTop: '1.4vw' }}>
        <span />
        {['Estático', 'Dinámico'].map((col) => (
          <motion.div key={col} animate={{ color: step >= 2 ? '#fff' : C.dim }} style={{ textAlign: 'center', fontWeight: 800, fontSize: '1.3vw' }}>{col}{col === 'Dinámico' && step >= 2 ? ' ⏱' : ''}</motion.div>
        ))}
        {(['Determinístico', 'Estocástico'] as const).map((row) => (
          <Fragment key={row}>
            <motion.div animate={{ color: step >= 1 ? '#fff' : C.dim }} style={{ alignSelf: 'center', fontWeight: 800, fontSize: '1.3vw' }}>{row}{row === 'Estocástico' && step >= 1 ? ' 🎲' : ''}</motion.div>
            {CELLS.filter((cell) => cell.row === row).map((cell) => {
              const isTarget = cell.isRandom && cell.isDynamic;
              const isLit = step >= 3 ? isTarget : true;
              return (
                <motion.div
                  key={`${cell.row}-${cell.col}`}
                  animate={{ opacity: isLit ? 1 : 0.25, scale: step >= 3 && isTarget ? 1.04 : 1, borderColor: step >= 3 && isTarget ? C.accent : C.line }}
                  transition={{ duration: 0.5 }}
                  style={{ border: '2px solid', borderRadius: 14, padding: '0.8vw 1.1vw', background: C.panel }}
                >
                  <Trace isRandom={step >= 1 && cell.isRandom} isDynamic={step >= 2 && cell.isDynamic} tick={tick} />
                  <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, marginTop: '0.4vw' }}>{cell.row.toLowerCase()} · {cell.col.toLowerCase()}{step >= 3 && isTarget ? ' ← la materia' : ''}</div>
                </motion.div>
              );
            })}
          </Fragment>
        ))}
      </div>
      <Note k={key} color={step === 3 ? C.accent : P.arrival}>{text}</Note>
    </ThemedSlide>
  );
}
