import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Hint, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Método del rechazo',
  seccion: 'Variables aleatorias',
  transition: 'slide',
  notes: 'f(x) = ¾·x·(2 − x) en [0, 2], máximo 0.75 en x = 1. Probar M = 0.75 (eficiencia 67%) contra M = 1.5 (33%).',
};

const A = 0;
const B = 2;
const f = (x: number) => 0.75 * x * (2 - x);
const M_OPTIONS = [0.75, 1, 1.5] as const;
const Y_TOP = 1.6; // vertical range drawn

interface Dot { id: number; x: number; y: number; isIn: boolean }

const CURVE = Array.from({ length: 51 }, (_, index) => {
  const x = A + ((B - A) * index) / 50;
  return `${(index / 50) * 100},${100 - (f(x) / Y_TOP) * 100}`;
}).join(' ');

export default function Rechazo() {
  const [m, setM] = useState<number>(0.75);
  const [dots, setDots] = useState<Dot[]>([]);
  const [stats, setStats] = useState({ total: 0, accepted: 0 });

  useEffect(() => {
    setDots([]);
    setStats({ total: 0, accepted: 0 });
    let id = 0;
    const timer = setInterval(() => {
      const t1 = Math.random();
      const t2 = Math.random();
      const x = A + (B - A) * t1;
      const y = m * t2;
      const isIn = y <= f(x);
      id += 1;
      const dot = { id, x, y, isIn };
      setDots((current) => [...current.slice(-160), dot]);
      setStats((current) => ({ total: current.total + 1, accepted: current.accepted + (isIn ? 1 : 0) }));
    }, 120);
    return () => clearInterval(timer);
  }, [m]);

  const last = dots[dots.length - 1];
  const efficiency = 1 / ((B - A) * m);

  return (
    <ThemedSlide theme={THEME} kicker="Generación de V.A." title="Acepto los puntos de abajo" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '2.6vw', marginTop: '1.2vw' }}>
        <div>
          <svg viewBox="-3 -3 106 108" style={{ width: '100%', height: '22vw', overflow: 'visible' }} preserveAspectRatio="none">
            <motion.rect x={0} width={100} animate={{ y: 100 - (m / Y_TOP) * 100, height: (m / Y_TOP) * 100 }} fill="rgb(255 255 255 / 0.05)" stroke={C.accent} strokeDasharray="2 1.5" strokeWidth={0.5} />
            <polygon points={`0,100 ${CURVE} 100,100`} fill="rgb(122 255 201 / 0.18)" />
            <polyline points={CURVE} fill="none" stroke={P.state} strokeWidth={0.9} />
            <line x1={0} x2={100} y1={100} y2={100} stroke={C.line} strokeWidth={0.5} />
            <AnimatePresence>
              {dots.map((dot) => (
                <motion.circle key={dot.id} initial={{ r: 3, opacity: 1 }} animate={{ r: 0.9, opacity: 0.85 }} cx={(dot.x / B) * 100} cy={100 - (dot.y / Y_TOP) * 100} fill={dot.isIn ? P.ok : P.bad} />
              ))}
            </AnimatePresence>
            <motion.text animate={{ y: 100 - (m / Y_TOP) * 100 - 2 }} x={101} fontSize={4} fill={C.accent} fontFamily="IBM Plex Mono">M={m}</motion.text>
            <text x={-1} y={106} fontSize={4} fill={C.dim} fontFamily="IBM Plex Mono">a=0</text>
            <text x={93} y={106} fontSize={4} fill={C.dim} fontFamily="IBM Plex Mono">b=2</text>
          </svg>
        </div>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>COTA M</div>
          <div style={{ display: 'flex', gap: '0.6vw', marginTop: '0.4vw' }}>
            {M_OPTIONS.map((option) => (
              <button key={option} type="button" onClick={(event) => { setM(option); event.currentTarget.blur(); }} style={{ padding: '0.4vw 0.9vw', borderRadius: 8, cursor: 'pointer', font: 'inherit', fontFamily: C.mono, fontSize: '1.1vw', border: `2px solid ${C.accent}`, background: option === m ? C.accent : 'transparent', color: option === m ? '#0f1626' : '#fff' }}>
                {option}{option === 0.75 ? ' (máx)' : ''}
              </button>
            ))}
          </div>
          {last && (
            <div style={{ fontFamily: C.mono, fontSize: '1.05vw', lineHeight: 1.7, marginTop: '1vw', padding: '0.6vw 0.9vw', background: C.panel, borderRadius: 10 }}>
              <div>x = a + (b − a)·τ₁ = {last.x.toFixed(2)}</div>
              <div>y = M·τ₂ = {last.y.toFixed(2)} · f(x) = {f(last.x).toFixed(2)}</div>
              <div style={{ color: last.isIn ? P.ok : P.bad, fontWeight: 700 }}>{last.isIn ? 'y ≤ f(x) → acepto x' : 'y > f(x) → rechazo'}</div>
            </div>
          )}
          <div style={{ display: 'flex', gap: '1.2vw', fontFamily: C.mono, fontSize: '1.05vw', marginTop: '0.9vw' }}>
            <span style={{ color: P.ok }}>aceptados {stats.accepted}</span>
            <span style={{ color: P.bad }}>rechazados {stats.total - stats.accepted}</span>
          </div>
          <Formula color={C.accent} style={{ marginTop: '0.7vw', fontSize: '1.1vw' }}>
            eficiencia = 1 / ((b−a)·M) = {(efficiency * 100).toFixed(0)}% · real {stats.total ? ((stats.accepted * 100) / stats.total).toFixed(0) : 0}%
          </Formula>
        </div>
      </div>
      <Note k="RECHAZO" color={P.state}>Se usa cuando no se puede despejar F⁻¹. Encierro f(x) en un rectángulo de altura M ≥ máx f. Cuanto más ajustado el M, menos puntos desperdicio. El intervalo [a, b] no se toca: es del enunciado.</Note>
      <Hint>clic en M para cambiar la cota</Hint>
    </ThemedSlide>
  );
}
