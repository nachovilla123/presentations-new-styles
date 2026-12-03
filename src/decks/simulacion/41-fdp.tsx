import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'fdp y F(x)', seccion: 'Variables aleatorias', steps: 3, transition: 'slide' };

const FACES = [1, 2, 3, 4, 5, 6];
/** Normal density (μ = 5, σ = 1.5) used for the continuous example. */
const f = (x: number) => Math.exp(-((x - 5) ** 2) / (2 * 1.5 ** 2)) / (1.5 * Math.sqrt(2 * Math.PI));

export default function Fdp() {
  const step = useStep();
  const tick = useTick(1400);
  const face = (tick * 5 + 2) % 6;
  const a = 2 + (tick % 4);
  const b = a + 2;
  const curve = Array.from({ length: 101 }, (_, index) => {
    const x = index / 10;
    return `${index},${100 - f(x) * 300}`;
  }).join(' ');
  const area = Array.from({ length: 21 }, (_, index) => {
    const x = a + ((b - a) * index) / 20;
    return `${x * 10},${100 - f(x) * 300}`;
  });
  const prob = Array.from({ length: 200 }, (_, index) => f(a + ((b - a) * (index + 0.5)) / 200) * ((b - a) / 200)).reduce((sum, value) => sum + value, 0);

  return (
    <ThemedSlide theme={THEME} kicker="Probabilidad, en 1 minuto" title="p(x), F(x) y el área bajo la curva" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3vw', marginTop: '1.6vw' }}>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>DADO · DISCRETA</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.8vw', height: '13vw', marginTop: '0.6vw', borderBottom: `1px solid ${C.line}` }}>
            {FACES.map((value, index) => (
              <div key={value} style={{ flex: 1, height: '100%', position: 'relative' }}>
                <motion.div animate={{ height: step >= 2 ? `${((index + 1) / 6) * 100}%` : '0%' }} transition={{ duration: 0.6, delay: index * 0.08 }} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: P.control, opacity: 0.35, borderRadius: '4px 4px 0 0' }} />
                <motion.div animate={{ height: step >= 1 ? `${100 / 6}%` : '0%', background: index === face && step >= 1 ? C.accent : P.arrival }} transition={{ duration: 0.4 }} style={{ position: 'absolute', bottom: 0, left: '20%', right: '20%', borderRadius: '4px 4px 0 0' }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.8vw', fontFamily: C.mono, fontSize: '0.95vw', marginTop: '0.3vw' }}>
            {FACES.map((value, index) => <span key={value} style={{ flex: 1, textAlign: 'center', color: index === face && step >= 1 ? C.accent : C.dim }}>{value}</span>)}
          </div>
          <div style={{ fontFamily: C.mono, fontSize: '1.05vw', marginTop: '0.6vw' }}>
            <span style={{ color: P.arrival }}>■ p(x) = 1/6</span>{step >= 2 && <span style={{ color: P.control, marginLeft: '1.2vw' }}>■ P(x) acumulada: 1/6 … 1</span>}
          </div>
        </div>
        <motion.div animate={{ opacity: step >= 3 ? 1 : 0.15 }}>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>CONTINUA · FUNCIÓN DE DENSIDAD</div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '13vw', marginTop: '0.6vw', overflow: 'visible' }}>
            <motion.polygon animate={{ points: `${a * 10},100 ${area.join(' ')} ${b * 10},100` }} transition={{ duration: 0.6 }} fill={P.result} opacity={0.55} />
            <polyline points={curve} fill="none" stroke={P.state} strokeWidth={2} vectorEffect="non-scaling-stroke" />
            <line x1={0} x2={100} y1={100} y2={100} stroke={C.line} vectorEffect="non-scaling-stroke" />
          </svg>
          <div style={{ fontFamily: C.mono, fontSize: '1.05vw', marginTop: '0.9vw' }}>P({a} ≤ X ≤ {b}) = área = <b style={{ color: P.result }}>{prob.toFixed(2)}</b></div>
        </motion.div>
      </div>
      <Note k={['DOS FUNCIONES', 'p(x)', 'F(x)', 'DENSIDAD'][step]} color={[C.accent, P.arrival, P.control, P.result][step]}>
        {[
          'Toda V.A. tiene una función que dice qué tan probable es cada valor y otra que acumula esas probabilidades.',
          'Función de probabilidad: p(x) ≥ 0 y la suma de todas da 1. En el dado, cada cara 1/6.',
          'F(x) acumula: probabilidad de valores ≤ x. Va de 0 a 1 y nunca baja (no decreciente).',
          'Densidad: no negativa, integral 1. Sus valores NO son probabilidades: la probabilidad es el área en un intervalo.',
        ][step]}
      </Note>
    </ThemedSlide>
  );
}
