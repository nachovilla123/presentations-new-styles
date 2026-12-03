import { motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Hint, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Euler',
  seccion: 'Simulación dinámica',
  transition: 'slide',
  notes: 'dS/dt = 10 − 0.5·S (entra 10 por unidad, sale el 50% de lo que hay). Con dt grande Euler oscila; con dt chico se pega a la curva exacta.',
};

const T_END = 12;
const Y_MAX = 32;
const DT_OPTIONS = [3, 1, 0.25] as const;
const exact = (t: number) => 20 - 20 * Math.exp(-0.5 * t);
const toX = (t: number) => (t / T_END) * 100;
const toY = (s: number) => 100 - (s / Y_MAX) * 100;
const EXACT = Array.from({ length: 121 }, (_, index) => `${toX(index / 10)},${toY(exact(index / 10))}`).join(' ');

function euler(dt: number): { t: number; s: number }[] {
  const points = [{ t: 0, s: 0 }];
  for (let t = dt; t <= T_END + 1e-9; t += dt) {
    const previous = points[points.length - 1];
    points.push({ t, s: previous.s + dt * (10 - 0.5 * previous.s) });
  }
  return points;
}

export default function Euler() {
  const [dt, setDt] = useState<number>(1);
  const points = euler(dt);
  const shown = Math.min(points.length, (useTick(dt < 1 ? 120 : 450, dt) % (points.length + 6)) + 1);
  const visible = points.slice(0, shown);
  const last = visible[visible.length - 1];

  return (
    <ThemedSlide theme={THEME} kicker="Cómo resuelve el software" title="Euler: avanzar con la pendiente" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '2.4vw', marginTop: '1.2vw' }}>
        <svg viewBox="-4 -4 108 108" preserveAspectRatio="none" style={{ width: '100%', height: '22vw', overflow: 'visible' }}>
          <line x1={0} y1={100} x2={100} y2={100} stroke={C.line} strokeWidth={0.5} />
          <line x1={0} y1={0} x2={0} y2={100} stroke={C.line} strokeWidth={0.5} />
          <line x1={0} x2={100} y1={toY(20)} y2={toY(20)} stroke={C.line} strokeDasharray="2 2" strokeWidth={0.4} />
          <polyline points={EXACT} fill="none" stroke={P.state} strokeWidth={1.2} />
          <polyline points={visible.map((point) => `${toX(point.t)},${toY(point.s)}`).join(' ')} fill="none" stroke={C.accent} strokeWidth={0.9} />
          {visible.map((point) => (
            <motion.circle key={`${dt}-${point.t}`} initial={{ r: 0 }} animate={{ r: 1.3 }} cx={toX(point.t)} cy={toY(point.s)} fill={C.accent} />
          ))}
          <text x={101} y={toY(20) + 1} fontSize={3.5} fill={C.dim} fontFamily="IBM Plex Mono">20</text>
        </svg>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>PASO dt</div>
          <div style={{ display: 'flex', gap: '0.6vw', marginTop: '0.4vw' }}>
            {DT_OPTIONS.map((option) => (
              <button key={option} type="button" onClick={(event) => { setDt(option); event.currentTarget.blur(); }} style={{ padding: '0.4vw 1vw', borderRadius: 8, cursor: 'pointer', font: 'inherit', fontFamily: C.mono, fontSize: '1.15vw', border: `2px solid ${C.accent}`, background: option === dt ? C.accent : 'transparent', color: option === dt ? '#0f1626' : '#fff' }}>{option}</button>
            ))}
          </div>
          <Formula color={P.state} style={{ marginTop: '1vw', fontSize: '1.1vw' }}>dS/dt = 10 − 0.5·S</Formula>
          <Formula color={C.accent} style={{ marginTop: '0.5vw', fontSize: '1.1vw' }}>Sₙ₊₁ = Sₙ + dt·(10 − 0.5·Sₙ)</Formula>
          <div style={{ fontFamily: C.mono, fontSize: '1.05vw', marginTop: '0.8vw', lineHeight: 1.6 }}>
            <div>t = {last.t.toFixed(2)} · Euler = <span style={{ color: C.accent }}>{last.s.toFixed(2)}</span></div>
            <div>exacta = <span style={{ color: P.state }}>{exact(last.t).toFixed(2)}</span> · error = {Math.abs(exact(last.t) - last.s).toFixed(2)}</div>
          </div>
        </div>
      </div>
      <Note k="dt" color={C.accent}>Euler sigue la pendiente actual durante todo el dt. Con dt grande se pasa de largo y oscila; con dt chico se pega a la curva. Runge-Kutta (RK II, RK IV) promedia pendientes y es más preciso.</Note>
      <Hint>clic en dt · <span style={{ color: P.state }}>— exacta</span> · <span style={{ color: C.accent }}>● Euler</span></Hint>
    </ThemedSlide>
  );
}
