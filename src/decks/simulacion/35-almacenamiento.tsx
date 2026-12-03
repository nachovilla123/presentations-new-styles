import { AnimatePresence, motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, CompareTable, Formula, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Almacenamiento intermedio',
  seccion: 'Variantes',
  transition: 'slide',
  notes: 'Banco de sangre: no hay puesto de atención, hay un stock en el medio. Dos eventos, los dos con EFNC.',
};

type Beat = { kind: 'donacion'; litros: number } | { kind: 'entrega'; litros: number };
const SCRIPT: readonly Beat[] = [
  { kind: 'donacion', litros: 30 }, { kind: 'entrega', litros: 20 }, { kind: 'donacion', litros: 15 }, { kind: 'entrega', litros: 40 },
  { kind: 'donacion', litros: 25 }, { kind: 'donacion', litros: 20 }, { kind: 'entrega', litros: 30 }, { kind: 'entrega', litros: 35 },
  { kind: 'donacion', litros: 40 }, { kind: 'entrega', litros: 10 },
];
const CAP = 60;

interface State { stock: number; entregas: number; nacion: number; max: number; last: string; isShort: boolean }

function run(beats: number): State {
  const state: State = { stock: 0, entregas: 0, nacion: 0, max: 0, last: 'stock inicial = 0', isShort: false };
  for (const beat of SCRIPT.slice(0, beats)) {
    state.isShort = false;
    if (beat.kind === 'donacion') {
      state.stock += beat.litros;
      state.last = `Donación de ${beat.litros} L → STOCK = ${state.stock}`;
      continue;
    }
    state.entregas += 1;
    if (state.stock >= beat.litros) {
      state.stock -= beat.litros;
      state.last = `Entrega de ${beat.litros} L → alcanza · STOCK = ${state.stock}`;
    } else {
      const falta = beat.litros - state.stock;
      state.nacion += 1;
      state.max = Math.max(state.max, falta);
      state.stock = 0;
      state.isShort = true;
      state.last = `Entrega de ${beat.litros} L → faltan ${falta} L: se piden a Nación`;
    }
  }
  return state;
}

export default function Almacenamiento() {
  const beat = useTick(1500) % (SCRIPT.length + 2);
  const state = run(Math.min(beat, SCRIPT.length));
  const current = beat > 0 && beat <= SCRIPT.length ? SCRIPT[beat - 1] : null;

  return (
    <ThemedSlide theme={THEME} kicker="Banco de sangre" title="Un stock en el medio, sin puesto" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.3fr', gap: '2.4vw', marginTop: '1.4vw' }}>
        <div style={{ display: 'flex', gap: '1.4vw', alignItems: 'flex-end' }}>
          <div style={{ display: 'grid', gap: '0.4vw', fontFamily: C.mono, fontSize: '1vw', textAlign: 'center' }}>
            <motion.div animate={{ opacity: current?.kind === 'donacion' ? 1 : 0.3, y: current?.kind === 'donacion' ? [0, 8, 0] : 0 }} style={{ color: P.arrival }}>donación ↓</motion.div>
            <div style={{ position: 'relative', width: '8vw', height: '14vw', border: `3px solid ${C.line}`, borderTop: 'none', borderRadius: '0 0 14px 14px', overflow: 'hidden' }}>
              <motion.div animate={{ height: `${(state.stock / CAP) * 100}%` }} transition={{ type: 'spring', stiffness: 90, damping: 15 }} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'linear-gradient(#ff6b6b, #c2185b)' }} />
              <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '1.6vw' }}>{state.stock} L</div>
            </div>
            <motion.div animate={{ opacity: current?.kind === 'entrega' ? 1 : 0.3 }} style={{ color: P.exit }}>entrega ↓</motion.div>
          </div>
          <AnimatePresence>
            {state.isShort && (
              <motion.div key={beat} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: '0.6vw 0.9vw', borderRadius: 10, background: P.control, color: '#0f1626', fontFamily: C.mono, fontWeight: 700, fontSize: '1vw', marginBottom: '6vw' }}>
                🇦🇷 pedido a Nación
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div>
          <CompareTable
            head={['Evento', 'EFNC', 'EFC', 'Condición']}
            rows={[['Donación', 'Donación', '—', '—'], ['Entrega', 'Entrega', '—', '—']]}
          />
          <motion.div key={beat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontFamily: C.mono, fontSize: '1.15vw', marginTop: '1vw', color: state.isShort ? P.control : '#fff' }}>{state.last}</motion.div>
          <Formula color={P.result} style={{ marginTop: '0.8vw', fontSize: '1.15vw' }}>% Nación = {state.nacion}·100/{state.entregas || 1} = {state.entregas ? Math.round((state.nacion * 100) / state.entregas) : 0}% · mayor pedido = {state.max} L</Formula>
        </div>
      </div>
      <Note k="EFNC" color={P.arrival}>Cada evento agenda al siguiente de su tipo. Un EFNC se encadena a partir de una fdp, de una constante o de una variable de control.</Note>
    </ThemedSlide>
  );
}
