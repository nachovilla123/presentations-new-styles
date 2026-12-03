import { motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Hint, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Simulación y decisiones', seccion: 'Fundamentos', transition: 'slide' };

const OPTIONS = [1, 2, 3, 4, 5] as const;
/** Illustrative average wait (minutes) for each number of cashiers: Yi = Ri(Ui). */
const WAIT: Record<number, number> = { 1: 24, 2: 11, 3: 6, 4: 3.5, 5: 2.5 };
/** Illustrative idle percentage: more cashiers, more idle time. */
const IDLE: Record<number, number> = { 1: 3, 2: 14, 3: 31, 4: 46, 5: 58 };

export default function Decisiones() {
  const [cajas, setCajas] = useState(2);
  const queue = Math.round(WAIT[cajas] / 3);

  return (
    <ThemedSlide theme={THEME} kicker="Simulación y toma de decisiones" title="Elegís U, mirás Y" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '3vw', marginTop: '1.6vw' }}>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: P.control }}>VARIABLE DE CONTROL U · cantidad de cajas</div>
          <div style={{ display: 'flex', gap: '0.6vw', marginTop: '0.6vw' }}>
            {OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={(event) => { setCajas(option); event.currentTarget.blur(); }}
                style={{ width: '3.6vw', height: '3.6vw', borderRadius: 10, cursor: 'pointer', font: 'inherit', fontFamily: C.mono, fontWeight: 700, fontSize: '1.5vw', border: `2px solid ${P.control}`, background: option === cajas ? P.control : 'transparent', color: option === cajas ? '#0f1626' : '#fff' }}
              >
                {option}
              </button>
            ))}
          </div>
          <div style={{ marginTop: '1.6vw', display: 'grid', gap: '0.7vw' }}>
            {Array.from({ length: cajas }).map((_, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.4vw' }}>
                <div style={{ width: '5vw', padding: '0.3vw 0', textAlign: 'center', borderRadius: 6, background: P.control, color: '#0f1626', fontFamily: C.mono, fontWeight: 700, fontSize: '0.9vw' }}>CAJA {index + 1}</div>
                {Array.from({ length: queue }).map((__, person) => (
                  <motion.div key={person} layout initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: '1.6vw', height: '1.6vw', borderRadius: '50%', background: P.arrival }} />
                ))}
              </motion.div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: P.result }}>VARIABLES DE RESULTADO Y = R(U)</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1vw', height: '14vw', marginTop: '0.8vw', borderBottom: `1px solid ${C.line}` }}>
            {OPTIONS.map((option) => (
              <div key={option} style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '0.2vw', height: '100%' }}>
                <motion.div animate={{ height: `${(WAIT[option] / 24) * 100}%`, opacity: option === cajas ? 1 : 0.35 }} style={{ flex: 1, background: P.result, borderRadius: '4px 4px 0 0' }} />
                <motion.div animate={{ height: `${(IDLE[option] / 60) * 100}%`, opacity: option === cajas ? 1 : 0.35 }} style={{ flex: 1, background: P.state, borderRadius: '4px 4px 0 0' }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '1vw', fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, marginTop: '0.3vw' }}>
            {OPTIONS.map((option) => <span key={option} style={{ flex: 1, textAlign: 'center', color: option === cajas ? '#fff' : C.dim }}>U={option}</span>)}
          </div>
          <div style={{ display: 'flex', gap: '1.4vw', marginTop: '0.8vw', fontSize: '1.05vw' }}>
            <span><b style={{ color: P.result }}>■</b> espera promedio: <b>{WAIT[cajas]} min</b></span>
            <span><b style={{ color: P.state }}>■</b> tiempo ocioso: <b>{IDLE[cajas]}%</b></span>
          </div>
        </div>
      </div>
      <Formula color={P.control} style={{ marginTop: '1.4vw' }}>Yᵢ = Rᵢ(Uᵢ) · conocer las relaciones R permite predecir y elegir la mejor Uᵢ</Formula>
      <Note k="DECIDIR" color={P.result}>Más cajas bajan la espera pero suben el tiempo ocioso. La simulación no decide: te da la información para hacerlo.</Note>
      <Hint>clic en la cantidad de cajas · valores ilustrativos</Hint>
    </ThemedSlide>
  );
}
