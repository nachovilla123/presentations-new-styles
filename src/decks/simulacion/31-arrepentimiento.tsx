import { AnimatePresence, motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Hint, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Arrepentimiento', seccion: 'Variantes', transition: 'slide' };

/** Illustrative regret probability given how many people the newcomer sees. */
function regret(ns: number): number {
  if (ns <= 2) return 0;
  if (ns <= 4) return 0.4;
  return 0.8;
}

type Beat = { kind: 'arrival'; r: number } | { kind: 'exit' };
const SCRIPT: readonly Beat[] = [
  { kind: 'arrival', r: 0.52 }, { kind: 'arrival', r: 0.31 }, { kind: 'arrival', r: 0.74 }, { kind: 'arrival', r: 0.18 },
  { kind: 'arrival', r: 0.63 }, { kind: 'arrival', r: 0.35 }, { kind: 'exit' }, { kind: 'arrival', r: 0.12 },
  { kind: 'arrival', r: 0.88 }, { kind: 'arrival', r: 0.27 }, { kind: 'exit' }, { kind: 'exit' },
  { kind: 'arrival', r: 0.44 }, { kind: 'exit' }, { kind: 'exit' }, { kind: 'exit' },
];

interface State { ns: number; total: number; regretted: number; last: { ns: number; p: number; r: number; stays: boolean } | null; isExit: boolean }

function run(beats: number): State {
  const state: State = { ns: 0, total: 0, regretted: 0, last: null, isExit: false };
  for (const beat of SCRIPT.slice(0, beats)) {
    if (beat.kind === 'exit') {
      state.ns = Math.max(0, state.ns - 1);
      state.isExit = true;
      continue;
    }
    const p = regret(state.ns);
    const stays = beat.r >= p;
    state.total += 1;
    state.last = { ns: state.ns, p, r: beat.r, stays };
    state.isExit = false;
    if (stays) state.ns += 1; else state.regretted += 1;
  }
  return state;
}

export default function Arrepentimiento() {
  const beat = (useTick(1500) % (SCRIPT.length + 2)) + 1;
  const state = run(Math.min(beat, SCRIPT.length));
  const last = state.last;

  return (
    <ThemedSlide theme={THEME} kicker="Variante · 1 puesto" title="Llega, mira la fila… ¿se queda?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '2.4vw', marginTop: '1.6vw' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5vw', minHeight: '5vw', padding: '0.8vw', border: `2px solid ${C.line}`, borderRadius: 12 }}>
            <div style={{ padding: '0.5vw 0.8vw', borderRadius: 8, background: P.state, color: '#0f1626', fontFamily: C.mono, fontWeight: 700, fontSize: '1vw' }}>PUESTO</div>
            <AnimatePresence>
              {Array.from({ length: state.ns }).map((_, index) => (
                <motion.div key={index} layout initial={{ scale: 0, x: 40 }} animate={{ scale: 1, x: 0 }} exit={{ scale: 0, x: -40 }} style={{ width: '2.4vw', height: '2.4vw', borderRadius: '50%', background: index === 0 ? P.state : P.arrival }} />
              ))}
            </AnimatePresence>
          </div>
          <div style={{ fontFamily: C.mono, fontSize: '1.1vw', marginTop: '0.6vw', color: C.dim }}>NS = <b style={{ color: P.state }}>{state.ns}</b></div>
          <AnimatePresence mode="wait">
            {last && !state.isExit && (
              <motion.div key={state.total} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ marginTop: '1vw', padding: '0.8vw 1.1vw', borderRadius: 12, border: `2px solid ${last.stays ? P.ok : P.bad}`, background: C.panel, fontFamily: C.mono, fontSize: '1.15vw', lineHeight: 1.6 }}>
                <div>Llega #{state.total} y ve NS = {last.ns}</div>
                <div>P(arrepentirse) = {last.p} · R = {last.r.toFixed(2)}</div>
                <div style={{ color: last.stays ? P.ok : P.bad, fontWeight: 700 }}>{last.stays ? `R ≥ ${last.p} → se queda (NS + 1)` : `R < ${last.p} → se arrepiente y se va`}</div>
              </motion.div>
            )}
            {state.isExit && (
              <motion.div key={`exit-${beat}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ marginTop: '1vw', padding: '0.8vw 1.1vw', borderRadius: 12, border: `2px solid ${P.exit}`, background: C.panel, fontFamily: C.mono, fontSize: '1.15vw' }}>
                Salida: NS − 1
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div>
          <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>TABLA DE ARREPENTIMIENTO (dato)</div>
          {[['NS ≤ 2', 0], ['3 ≤ NS ≤ 4', 0.4], ['NS ≥ 5', 0.8]].map(([range, p]) => (
            <motion.div key={range} animate={{ background: last && !state.isExit && last.p === p ? 'rgb(255 255 255 / 0.14)' : C.panel }} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5vw 0.9vw', marginTop: '0.4vw', borderRadius: 8, fontFamily: C.mono, fontSize: '1.1vw' }}>
              <span>{range}</span><span style={{ color: P.bad }}>{Number(p) * 100}%</span>
            </motion.div>
          ))}
          <div style={{ display: 'flex', gap: '1.5vw', marginTop: '1.2vw', fontFamily: C.mono, fontSize: '1.05vw' }}>
            <span>llegaron <b>{state.total}</b></span>
            <span style={{ color: P.bad }}>arrepentidos <b>{state.regretted}</b></span>
          </div>
          <Formula color={P.bad} style={{ marginTop: '0.8vw', fontSize: '1.15vw' }}>PARR = {state.regretted} · 100 / {state.total || 1} = {state.total ? ((state.regretted * 100) / state.total).toFixed(0) : 0}%</Formula>
        </div>
      </div>
      <Note k="EN EL DIAGRAMA" color={P.bad}>En la llegada, antes de NS + 1: genero R y comparo con la probabilidad según NS. Si se arrepiente, cuento y no entra (no suma a NS ni a STLL).</Note>
      <Hint>probabilidades ilustrativas · el % de arrepentimiento siempre es un dato del enunciado</Hint>
    </ThemedSlide>
  );
}
