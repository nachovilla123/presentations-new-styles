import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, Stage } from './parts/ui';

export const meta: SlideMeta = { title: 'FlushScheduler', seccion: 'Los PRs', steps: 2, transition: 'slide' };

const BUFFERS = 8;
const MAX_FILL = 8;
const FLUSH_TICKS = 3;
const SLOTS = 4;
const RATES = [3, 2, 3, 1, 2, 3, 2, 1];

type Status = 'filling' | 'queued' | 'flushing';
interface Buffer { fill: number; status: Status; remaining: number }

function initial(): Buffer[] {
  return RATES.map((_, index) => ({ fill: (index * 2) % MAX_FILL, status: 'filling', remaining: 0 }));
}

/** One simulation tick: buffers fill, full ones queue, and queued ones get a slot when the semaphore allows it. */
function advance(buffers: Buffer[], queue: number[], maxConcurrent: number): [Buffer[], number[]] {
  const next = buffers.map((buffer, index): Buffer => {
    if (buffer.status === 'filling') {
      const fill = buffer.fill + RATES[index];
      return fill >= MAX_FILL ? { fill: MAX_FILL, status: 'queued', remaining: FLUSH_TICKS } : { ...buffer, fill };
    }
    if (buffer.status === 'flushing') return buffer.remaining <= 1 ? { fill: 0, status: 'filling', remaining: 0 } : { ...buffer, remaining: buffer.remaining - 1 };
    return buffer;
  });
  const waiting = [...queue.filter((index) => next[index].status === 'queued')];
  next.forEach((buffer, index) => { if (buffer.status === 'queued' && !waiting.includes(index)) waiting.push(index); });
  let running = next.filter((buffer) => buffer.status === 'flushing').length;
  while (waiting.length && running < maxConcurrent) {
    const index = waiting.shift()!;
    next[index] = { ...next[index], status: 'flushing' };
    running += 1;
  }
  return [next, waiting];
}

export default function FlushScheduler() {
  const step = useStep();
  const maxConcurrent = step === 0 ? SLOTS : step === 1 ? Infinity : SLOTS;
  const [sim, setSim] = useState<{ buffers: Buffer[]; queue: number[] }>({ buffers: initial(), queue: [] });

  useEffect(() => {
    setSim({ buffers: initial(), queue: [] });
    const id = setInterval(() => setSim((current) => {
      const [buffers, queue] = advance(current.buffers, current.queue, maxConcurrent);
      return { buffers, queue };
    }), 650);
    return () => clearInterval(id);
  }, [maxConcurrent]);

  const flushing = sim.buffers.filter((buffer) => buffer.status === 'flushing').length;
  const isOverloaded = flushing > SLOTS;

  return (
    <ThemedSlide theme="isometric" kicker="PR #200 · concepto 08" title={step === 1 ? 'Sin límite: todos escriben a la vez' : 'FlushScheduler: un semáforo de 4 slots'} align="start">
      <Stage height="32vh">
        <div style={{ position: 'absolute', left: 0, top: 0, width: '62%', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1vw' }}>
          {sim.buffers.map((buffer, index) => {
            const color = buffer.status === 'flushing' ? C.ok : buffer.status === 'queued' ? C.accent : C.partitions[index % 4];
            return (
              <div key={index} style={{ border: `2px solid ${color}`, borderRadius: 8, padding: '0.5vw', background: C.panel }}>
                <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color }}>{index === 0 ? 'shared' : `cliente ${index}`}</div>
                <div style={{ height: '0.8vw', background: 'rgb(255 255 255 / 0.1)', borderRadius: 4, margin: '0.4vw 0' }}>
                  <div style={{ width: `${(buffer.fill / MAX_FILL) * 100}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.5s' }} />
                </div>
                <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>{buffer.status === 'filling' ? 'acumulando' : buffer.status === 'queued' ? `en cola #${sim.queue.indexOf(index) + 1}` : 'escribiendo…'}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', right: 0, top: 0, width: '33%' }}>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim, marginBottom: '0.5vw' }}>{step === 1 ? 'SIN SCHEDULER' : `SLOTS (${SLOTS})`}</div>
          {step !== 1 && (
            <div style={{ display: 'flex', gap: '0.7vw' }}>
              {Array.from({ length: SLOTS }).map((_, slot) => (
                <div key={slot} style={{ flex: 1, height: '3.5vw', borderRadius: 8, border: `2px solid ${slot < flushing ? C.ok : C.line}`, background: slot < flushing ? C.ok : 'transparent', transition: 'all 0.3s' }} />
              ))}
            </div>
          )}
          <div style={{ marginTop: '1.4vw', padding: '0.8vw', borderRadius: 10, border: `2px solid ${isOverloaded ? C.bad : C.partitions[2]}`, fontFamily: C.mono }}>
            <div style={{ fontSize: '0.95vw', color: C.dim }}>escrituras simultáneas al warehouse</div>
            <div style={{ fontSize: '3vw', fontWeight: 700, color: isOverloaded ? C.bad : C.ok }}>{flushing}{isOverloaded ? ' ⚠' : ''}</div>
          </div>
        </div>
      </Stage>
      {step === 0 && <Note k="SEMÁFORO">Como hay N buffers, limita cuántos escriben al warehouse a la vez (BATCH_MAX_CONCURRENT_FLUSHES, 4). El resto espera en cola FIFO.</Note>}
      {step === 1 && <Note k="SIN SCHEDULER" color={C.bad}>Con 50 clientes dedicados, cada buffer escribiría cuando se llena y el warehouse recibiría decenas de escrituras a la vez.</Note>}
      {step === 2 && <Note k="DETALLES" color={C.ok}>Un flush que pasa 60 s (BATCH_FLUSH_SLOT_TIMEOUT_MS) devuelve su slot; un buffer vacío no ocupa slot. Y el flush parte por topic: si falla uno, solo ese se reencola.</Note>}
    </ThemedSlide>
  );
}
