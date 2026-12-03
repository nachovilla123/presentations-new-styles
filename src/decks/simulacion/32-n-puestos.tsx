import { AnimatePresence, motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, CompareTable, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'N puestos', seccion: 'Variantes', steps: 2, transition: 'slide' };

const N = 3;
type Beat = 'arrival' | 0 | 1 | 2;
const SCRIPT: readonly Beat[] = ['arrival', 'arrival', 'arrival', 'arrival', 'arrival', 0, 'arrival', 2, 'arrival', 'arrival', 1, 0, 2, 1, 0, 2, 1];

interface Scene { queues: number[]; waiting: number; busy: boolean[]; last: string }

/** N queues: newcomers pick the shortest queue, ties go to the last one. */
function runQueues(beats: number): Scene {
  const queues = Array(N).fill(0) as number[];
  let last = '';
  for (const beat of SCRIPT.slice(0, beats)) {
    if (beat === 'arrival') {
      const min = Math.min(...queues);
      const target = queues.lastIndexOf(min);
      const isTie = queues.filter((value) => value === min).length > 1;
      queues[target] += 1;
      last = `Llegada → cola ${target + 1} (la de menos gente${isTie ? '; empate → la última' : ''})`;
    } else if (queues[beat] > 0) {
      queues[beat] -= 1;
      last = `Salida(${beat + 1}) → NS(${beat + 1}) = ${queues[beat]}${queues[beat] >= 1 ? ' ≥ 1: pasa el siguiente' : ': puesto ocioso'}`;
    }
  }
  return { queues, waiting: 0, busy: queues.map((value) => value > 0), last };
}

/** One shared queue: a free server is one whose TPS(i) = HV. */
function runShared(beats: number): Scene {
  const busy = Array(N).fill(false) as boolean[];
  let ns = 0;
  let last = '';
  for (const beat of SCRIPT.slice(0, beats)) {
    if (beat === 'arrival') {
      ns += 1;
      if (ns <= N) {
        const free = busy.indexOf(false);
        busy[free] = true;
        last = `Llegada · NS = ${ns} ≤ N → busco TPS(i) = HV: puesto ${free + 1}`;
      } else last = `Llegada · NS = ${ns} > N → espera en la cola única`;
    } else if (busy[beat]) {
      ns -= 1;
      if (ns >= N) last = `Salida(${beat + 1}) · NS = ${ns} ≥ N → el puesto ${beat + 1} toma al siguiente`;
      else { busy[beat] = false; last = `Salida(${beat + 1}) · NS = ${ns} < N → TPS(${beat + 1}) = HV`; }
    }
  }
  return { queues: [], waiting: Math.max(0, ns - N), busy, last };
}

function Dot({ color }: { color: string }) {
  return <motion.div layout initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} style={{ width: '2.8vw', height: '2.8vw', borderRadius: '50%', background: color, flexShrink: 0 }} />;
}

export default function NPuestos() {
  const step = useStep();
  const isShared = step >= 1;
  const beat = (useTick(1200, isShared) % (SCRIPT.length + 2)) + 1;
  const scene = isShared ? runShared(Math.min(beat, SCRIPT.length)) : runQueues(Math.min(beat, SCRIPT.length));

  return (
    <ThemedSlide theme={THEME} kicker="Variante · N es variable de control" title={isShared ? 'N puestos, una cola única' : 'N puestos, N colas'} align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2vw', marginTop: '2vw' }}>
        <div style={{ display: 'grid', gap: '1.1vw', alignContent: 'start' }}>
          {Array.from({ length: N }).map((_, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.4vw', flexDirection: 'row-reverse', justifyContent: 'flex-end' }}>
              <AnimatePresence>
                {!isShared && Array.from({ length: Math.max(0, scene.queues[index] - 1) }).map((__, person) => <Dot key={person} color={P.arrival} />)}
              </AnimatePresence>
              <motion.div animate={{ borderColor: scene.busy[index] ? P.state : C.line }} style={{ width: '14vw', padding: '0.5vw 0.8vw', border: '2px solid', borderRadius: 10, display: 'flex', alignItems: 'center', gap: '0.5vw' }}>
                <span style={{ fontFamily: C.mono, fontSize: '1.3vw', fontWeight: 700 }}>P{index + 1}</span>
                <AnimatePresence>{scene.busy[index] && <Dot color={P.state} />}</AnimatePresence>
                <span style={{ fontFamily: C.mono, fontSize: '1.1vw', color: scene.busy[index] ? P.exit : C.dim, marginLeft: 'auto' }}>{scene.busy[index] ? 'TPS(i)' : 'HV'}</span>
              </motion.div>
            </div>
          ))}
          {isShared && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4vw', marginTop: '0.4vw' }}>
              <span style={{ fontFamily: C.mono, fontSize: '1.1vw', color: C.dim, width: '14vw' }}>cola única ←</span>
              <AnimatePresence>{Array.from({ length: scene.waiting }).map((_, person) => <Dot key={person} color={P.arrival} />)}</AnimatePresence>
            </div>
          )}
          <div style={{ fontFamily: C.mono, fontSize: '1.2vw', color: C.accent, minHeight: '3.2vw', marginTop: '0.8vw' }}>{scene.last}</div>
        </div>
        <CompareTable
          head={['Evento', 'EFNC', 'EFC', 'Condición']}
          rows={[
            ['Llegada', 'Llegada', 'Salida(i)', isShared ? 'NS ≤ N' : 'NS(i) = 1'],
            ['Salida(i)', '—', 'Salida(i)', isShared ? 'NS ≥ N' : 'NS(i) ≥ 1'],
          ]}
        />
      </div>
      {isShared ? (
        <Note k="UNA COLA" color={P.state}>Estado: un solo NS. Puesto libre = TPS(i) = HV. Si NS supera N, empieza a haber cola; si NS {'<'} N, hay puestos ociosos.</Note>
      ) : (
        <Note k="N COLAS" color={P.arrival}>Estado: NS(i), uno por puesto. El que llega va a la cola con menos gente; en empate, a la última. Antes de terminar, vaciar TODAS las colas.</Note>
      )}
    </ThemedSlide>
  );
}
