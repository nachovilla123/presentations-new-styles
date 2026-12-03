import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Btn } from './parts/apis-colas';
import { Msg, QueueTube } from './parts/colas-diagrama';
import { Box, C, Note, PALETTE, Stage, THEME, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Colas de mensajes: simulador',
  seccion: 'Integración · Mensajería',
  transition: 'slide',
  notes: 'Simulación en vivo. El productor agrega mensajes a la cola sin esperar a nadie. Probar: 1) ráfaga de mensajes: la cola los acumula (búfer) y el consumidor los drena a su ritmo. 2) Matar al consumidor: el productor sigue funcionando y los mensajes esperan en la cola (disponibilidad, desacople). Si el consumidor muere con un mensaje a medio procesar, como no llegó a confirmarlo (ack) el mensaje vuelve a la cola y se reentrega (borde rojo). 3) Agregar consumidores: se reparten los mensajes y la cola se vacía más rápido (escalabilidad). Cada mensaje lo procesa un solo consumidor.',
};

const TICK_MS = 300;
const PROCESS_TICKS = 6;
const AUTO_EVERY = 4;
const MAX_VISIBLE = 9;
const CONSUMER_COLORS = [PALETTE.blue, PALETTE.purple, PALETTE.green] as const;
const CONSUMER_TOP = [0, 36, 72] as const;

interface Consumer { id: number; isAlive: boolean; busy: number | null; progress: number }
interface Sim { tick: number; queue: number[]; nextId: number; consumers: Consumer[]; acked: number; produced: number; retries: number[]; isAuto: boolean }

const INITIAL: Sim = { tick: 0, queue: [], nextId: 1, consumers: [{ id: 1, isAlive: true, busy: null, progress: 0 }], acked: 0, produced: 0, retries: [], isAuto: true };

function step(sim: Sim): Sim {
  const queue = [...sim.queue];
  let { nextId, produced, acked } = sim;
  if (sim.isAuto && sim.tick % AUTO_EVERY === 0) { queue.push(nextId); nextId += 1; produced += 1; }
  const consumers = sim.consumers.map((consumer) => {
    if (!consumer.isAlive) return consumer;
    if (consumer.busy !== null) {
      if (consumer.progress + 1 >= PROCESS_TICKS) {
        // Ack, then pull the next message right away.
        acked += 1;
        const following = queue.shift();
        return { ...consumer, busy: following ?? null, progress: 0 };
      }
      return { ...consumer, progress: consumer.progress + 1 };
    }
    const next = queue.shift();
    return next === undefined ? consumer : { ...consumer, busy: next, progress: 0 };
  });
  return { ...sim, tick: sim.tick + 1, queue, nextId, produced, acked, consumers };
}

export default function ColasSimulador() {
  const [sim, setSim] = useState<Sim>(INITIAL);

  useEffect(() => {
    const id = setInterval(() => setSim(step), TICK_MS);
    return () => clearInterval(id);
  }, []);

  const produce = (count: number) => setSim((current) => ({
    ...current,
    queue: [...current.queue, ...Array.from({ length: count }, (_, index) => current.nextId + index)],
    nextId: current.nextId + count,
    produced: current.produced + count,
  }));

  const toggleConsumer = (id: number) => setSim((current) => {
    const target = current.consumers.find((consumer) => consumer.id === id);
    if (!target) return current;
    // Dying mid-work: no ack was sent, so the message goes back to the front of the queue.
    const lost = target.isAlive && target.busy !== null ? target.busy : null;
    return {
      ...current,
      queue: lost === null ? current.queue : [lost, ...current.queue],
      retries: lost === null ? current.retries : [...current.retries, lost],
      consumers: current.consumers.map((consumer) => (consumer.id === id ? { ...consumer, isAlive: !consumer.isAlive, busy: null, progress: 0 } : consumer)),
    };
  });

  const addConsumer = () => setSim((current) => (current.consumers.length >= 3 ? current : {
    ...current,
    consumers: [...current.consumers, { id: current.consumers.length + 1, isAlive: true, busy: null, progress: 0 }],
  }));

  const alive = sim.consumers.filter((consumer) => consumer.isAlive).length;
  const visible = sim.queue.slice(0, MAX_VISIBLE);
  const hidden = sim.queue.length - visible.length;
  const retrySet = new Set(sim.retries);

  const note = alive === 0
    ? ['SIN CONSUMIDORES', 'El productor sigue enviando: la cola acumula. Nada se pierde mientras el consumidor está caído.', PALETTE.red]
    : sim.queue.length > 6
      ? ['BÚFER', 'Llegan más mensajes de los que se procesan: la cola amortigua. Sumá consumidores para drenarla.', PALETTE.orange]
      : sim.retries.length > 0
        ? ['REENTREGA', 'Un consumidor murió sin confirmar (ack): su mensaje volvió a la cola (borde rojo).', PALETTE.red]
        : ['ASÍNCRONO', 'El productor no espera al consumidor. Cada mensaje lo procesa un solo consumidor y se confirma (ack).', C.accent];

  return (
    <ThemedSlide theme={THEME} kicker="Colas de mensajes · probalo" title="Desacople en vivo" align="start">
      <Stage height="30vh">
        <WireLayer>
          <Wire x1={15} y1={50} x2={21} y2={50} color={PALETTE.teal} />
          {sim.consumers.map((consumer) => (
            <Wire key={consumer.id} x1={63} y1={50} x2={72} y2={CONSUMER_TOP[consumer.id - 1] + 13} color={CONSUMER_COLORS[consumer.id - 1]} isActive={consumer.isAlive} />
          ))}
        </WireLayer>
        <Box label="Productor" sub={sim.isAuto ? 'enviando…' : 'en pausa'} color={PALETTE.teal} x="0" y="34%" w="15%" h="10vh" />
        <QueueTube ids={visible} retries={retrySet} label={`COLA · ${sim.queue.length} en espera`} x="21%" y="34%" w="42%" h="10vh">
          {hidden > 0 && <div style={{ position: 'absolute', left: '-0.6vw', top: '-0.6vw', padding: '0.1vw 0.5vw', borderRadius: 6, background: PALETTE.red, fontFamily: C.mono, fontSize: '0.85vw', fontWeight: 700 }}>+{hidden}</div>}
        </QueueTube>
        {sim.consumers.map((consumer) => {
          const color = CONSUMER_COLORS[consumer.id - 1];
          return (
            <Box
              key={consumer.id}
              label={`Consumidor ${consumer.id}`}
              sub={!consumer.isAlive ? 'caído ✕' : consumer.busy !== null ? 'procesando' : 'esperando'}
              color={color}
              x="72%"
              y={`${CONSUMER_TOP[consumer.id - 1]}%`}
              w="28%"
              h="8.5vh"
              isDead={!consumer.isAlive}
            >
              <div style={{ position: 'absolute', right: '0.7vw', top: '50%', transform: 'translateY(-50%)' }}>
                {consumer.busy !== null && <Msg key={consumer.busy} id={consumer.busy} size="2.2vw" isLayout={false} isRetry={retrySet.has(consumer.busy)} />}
              </div>
              <motion.div animate={{ width: `${(consumer.progress / PROCESS_TICKS) * 100}%` }} transition={{ duration: consumer.progress === 0 ? 0 : TICK_MS / 1000, ease: 'linear' }} style={{ position: 'absolute', left: 0, bottom: 0, height: 4, background: color, borderRadius: 2 }} />
            </Box>
          );
        })}
      </Stage>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6vw', marginTop: '1vw', alignItems: 'center' }}>
        <Btn color={PALETTE.teal} onClick={() => produce(1)}>+1 mensaje</Btn>
        <Btn color={PALETTE.teal} onClick={() => produce(6)}>ráfaga ×6</Btn>
        <Btn color={PALETTE.teal} isActive={sim.isAuto} onClick={() => setSim((current) => ({ ...current, isAuto: !current.isAuto }))}>auto {sim.isAuto ? 'ON' : 'OFF'}</Btn>
        <span style={{ width: '1vw' }} />
        {sim.consumers.map((consumer) => (
          <Btn key={consumer.id} color={consumer.isAlive ? PALETTE.red : PALETTE.green} onClick={() => toggleConsumer(consumer.id)}>
            {consumer.isAlive ? `matar C${consumer.id}` : `revivir C${consumer.id}`}
          </Btn>
        ))}
        {sim.consumers.length < 3 && <Btn color={PALETTE.purple} onClick={addConsumer}>+ consumidor</Btn>}
        <Btn color={C.dim} onClick={() => setSim(INITIAL)}>↺ reiniciar</Btn>
        <span style={{ marginLeft: 'auto', fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>
          producidos <b style={{ color: '#fff' }}>{sim.produced}</b> · ack <b style={{ color: PALETTE.green }}>{sim.acked}</b> · reentregas <b style={{ color: PALETTE.red }}>{sim.retries.length}</b>
        </span>
      </div>
      <Note k={note[0]} color={note[2]}>{note[1]}</Note>
    </ThemedSlide>
  );
}
