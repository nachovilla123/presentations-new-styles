import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Método de la función inversa',
  seccion: 'Variables aleatorias',
  steps: 3,
  transition: 'slide',
  notes: 'Ejemplo: f(x) = 2x en [0,1]. F(x) = x², igualo a U y despejo x = √U. El histograma tiende al triángulo de la fdp.',
};

const BINS = 10;
const F = (x: number) => x * x;
const CURVE = Array.from({ length: 51 }, (_, index) => `${index * 2},${100 - F(index / 50) * 100}`).join(' ');

export default function Inversa() {
  const step = useStep();
  const [u, setU] = useState(0.64);
  const [counts, setCounts] = useState<number[]>(() => Array(BINS).fill(0));
  const isRunning = step >= 2;

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      const next = Math.random();
      setU(next);
      setCounts((current) => {
        const copy = [...current];
        copy[Math.min(BINS - 1, Math.floor(Math.sqrt(next) * BINS))] += 1;
        return copy;
      });
    }, step >= 3 ? 60 : 900);
    return () => clearInterval(id);
  }, [isRunning, step]);

  const x = Math.sqrt(u);
  const total = counts.reduce((sum, value) => sum + value, 0);
  const maxCount = Math.max(1, ...counts);
  const showProjection = step >= 1;

  return (
    <ThemedSlide theme={THEME} kicker="Generación de V.A." title="x = F⁻¹(U)" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 0.9fr', gap: '2.4vw', marginTop: '1.4vw', alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>F(x) = x² · acumulada</div>
          <div style={{ position: 'relative', marginTop: '0.6vw' }}>
            <svg viewBox="-2 -2 104 104" style={{ width: '17vw', height: '17vw', overflow: 'visible' }}>
              <rect x={0} y={0} width={100} height={100} fill="none" stroke={C.line} />
              <polyline points={CURVE} fill="none" stroke={P.control} strokeWidth={1.6} />
              {showProjection && (
                <>
                  <motion.line animate={{ x1: 0, y1: 100 - u * 100, x2: x * 100, y2: 100 - u * 100 }} transition={{ duration: step >= 3 ? 0.05 : 0.5 }} stroke={C.accent} strokeWidth={1} strokeDasharray="2 1.5" />
                  <motion.line animate={{ x1: x * 100, y1: 100 - u * 100, x2: x * 100, y2: 100 }} transition={{ duration: step >= 3 ? 0.05 : 0.5, delay: step >= 3 ? 0 : 0.4 }} stroke={P.state} strokeWidth={1} strokeDasharray="2 1.5" />
                  <motion.circle animate={{ cx: 0, cy: 100 - u * 100 }} r={2.4} fill={C.accent} transition={{ duration: step >= 3 ? 0.05 : 0.5 }} />
                  <motion.circle animate={{ cx: x * 100, cy: 100 }} r={2.4} fill={P.state} transition={{ duration: step >= 3 ? 0.05 : 0.5, delay: step >= 3 ? 0 : 0.4 }} />
                </>
              )}
              <text x={-1} y={-4} fontSize={5} fill={C.accent} fontFamily="IBM Plex Mono">U</text>
              <text x={98} y={108} fontSize={5} fill={P.state} fontFamily="IBM Plex Mono">x</text>
            </svg>
          </div>
          {showProjection && <div style={{ fontFamily: C.mono, fontSize: '1.1vw', marginTop: '0.4vw' }}><span style={{ color: C.accent }}>U = {u.toFixed(2)}</span> → <span style={{ color: P.state }}>x = √U = {x.toFixed(2)}</span></div>}
        </div>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>HISTOGRAMA DE x · {total} valores</div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 3, height: '17vw', marginTop: '0.6vw', borderBottom: `1px solid ${C.line}` }}>
            {counts.map((count, index) => (
              <motion.div key={index} animate={{ height: `${(count / maxCount) * 100}%` }} transition={{ duration: 0.15 }} style={{ flex: 1, background: P.state, opacity: 0.85, borderRadius: '3px 3px 0 0' }} />
            ))}
            {step >= 3 && (
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                <line x1={0} y1={100} x2={100} y2={100 - (100 * 2) / 1.9} stroke={P.control} strokeWidth={1.2} strokeDasharray="3 2" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
          </div>
          {step >= 3 && <div style={{ fontFamily: C.mono, fontSize: '1vw', color: P.control, marginTop: '0.4vw' }}>- - f(x) = 2x: el histograma la copia</div>}
        </div>
        <div style={{ display: 'grid', gap: '0.6vw' }}>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>ALGORITMO · fdp dato f(x) = 2x</div>
          <Formula color={P.control} style={{ fontSize: '1.15vw' }}>1. F(x) = ∫₀ˣ 2t dt = x²</Formula>
          <Formula color={C.accent} style={{ fontSize: '1.15vw' }}>2. F(x) = U → x² = U</Formula>
          <Formula color={P.state} style={{ fontSize: '1.15vw' }}>3. x = F⁻¹(U) = √U</Formula>
        </div>
      </div>
      <Note k={['IDEA', 'PROYECTAR', 'REPETIR', 'RESULTADO'][step]} color={[C.accent, C.accent, P.state, P.control][step]}>
        {[
          'F(x) siempre vale entre 0 y 1, igual que un número aleatorio uniforme. Usamos F al revés.',
          'Sorteo U en el eje vertical, voy horizontal hasta la curva y bajo: ese es el x generado.',
          'Cada U uniforme da un x. Donde F es más empinada, más U caen en el mismo tramo de x.',
          'Los x responden a f(x). Si no se puede despejar F⁻¹, se usa el método del rechazo.',
        ][step]}
      </Note>
    </ThemedSlide>
  );
}
