import { motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Hint, P, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'EaE vs Δt',
  seccion: 'Δt constante',
  transition: 'zoom',
  notes: 'La metodología se DETERMINA, no se elige: por los datos, la unidad de los valores fijos, los objetivos y la eficiencia.',
};

type Answer = 'EaE' | 'Δt';
const CASES: readonly { text: string; answer: Answer; why: string }[] = [
  { text: 'Los clientes llegan con IA ~ fdp en minutos. Se pide la espera promedio de cada cliente.', answer: 'EaE', why: 'Hay un dato concatenador (IA) y se pide información a nivel evento.' },
  { text: 'La demanda viene como fdp de unidades vendidas por día. Costo de almacenamiento diario.', answer: 'Δt', why: 'El dato es una densidad (cantidad por unidad de tiempo): Δt = 1 día.' },
  { text: 'Llega un camión cada 3 a 5 días (fdp) y entre camiones no pasa nada.', answer: 'EaE', why: 'Muchos Δt vacíos y se puede saber cuándo ocurre cada evento: EaE es más eficiente.' },
  { text: 'Personas que suben al colectivo: fdp por mes. Se pide la recaudación anual.', answer: 'Δt', why: 'Densidad mensual: no se puede dividir por 30; Δt = 1 mes (la MAYOR unidad).' },
  { text: 'IA de clientes en minutos, pero los costos son por día y se pide el costo mensual.', answer: 'Δt', why: 'La unidad de los valores fijos manda: no se puede iterar por menos de un día.' },
  { text: 'Se pide el tiempo de permanencia de cada pieza que pasa por el taller.', answer: 'EaE', why: 'Si los objetivos piden detalle por evento, la única forma es evento a evento.' },
];

export default function EaeVsDt() {
  const [picks, setPicks] = useState<Record<number, Answer>>({});
  const score = Object.entries(picks).filter(([index, pick]) => CASES[Number(index)].answer === pick).length;

  return (
    <ThemedSlide theme={THEME} kicker={`Determinar, no elegir · ${score}/${Object.keys(picks).length} bien`} title="¿Evento a evento o Δt constante?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8vw', marginTop: '1.2vw' }}>
        {CASES.map((entry, index) => {
          const pick = picks[index];
          const isRight = pick === entry.answer;
          return (
            <motion.div key={entry.text} animate={{ borderColor: pick ? (isRight ? P.ok : P.bad) : C.line }} style={{ border: '2px solid', borderRadius: 10, padding: '0.7vw 0.9vw', background: C.panel, minHeight: '9vw' }}>
              <div style={{ fontSize: '1.2vw', lineHeight: 1.35 }}>{entry.text}</div>
              {pick ? (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: '1.1vw', marginTop: '0.4vw', color: isRight ? P.ok : P.bad }}>
                  <b>{isRight ? '✓' : '✕'} {entry.answer}</b> · <span style={{ color: '#fff' }}>{entry.why}</span>
                </motion.div>
              ) : (
                <div style={{ display: 'flex', gap: '0.5vw', marginTop: '0.5vw' }}>
                  {(['EaE', 'Δt'] as const).map((option) => (
                    <button key={option} type="button" onClick={(event) => { setPicks((current) => ({ ...current, [index]: option })); event.currentTarget.blur(); }} style={{ padding: '0.3vw 1.2vw', borderRadius: 6, cursor: 'pointer', font: 'inherit', fontFamily: C.mono, fontSize: '1.15vw', border: `1px solid ${option === 'EaE' ? P.state : C.accent}`, background: 'transparent', color: '#fff' }}>{option}</button>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
      <Hint>criterios: cómo vienen los datos · unidad de los valores fijos · objetivos · eficiencia</Hint>
    </ThemedSlide>
  );
}
