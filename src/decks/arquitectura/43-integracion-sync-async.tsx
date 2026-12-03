import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Sincrónica o asincrónica?',
  seccion: 'Integración',
  steps: 3,
  transition: 'slide',
  notes: '¿Sincrónica o asincrónica? Esta decisión dependerá exclusivamente de las necesidades del negocio y/o restricciones técnicas. Sincrónica: el que llama espera la respuesta (bloqueado). Asincrónica: deja el pedido y sigue trabajando; la respuesta o el procesamiento llegan después.',
};

const PHASES = 8;

/** One lane: caller → callee; `isAsync` decides whether the caller waits. */
function Lane({ isAsync, isActive, top, tick }: { isAsync: boolean; isActive: boolean; top: number; tick: number }) {
  const phase = tick % PHASES;
  const isWaiting = !isAsync && phase >= 1 && phase < 5;
  const color = isAsync ? PALETTE.green : PALETTE.blue;
  const y = `${top + 6}vh`;
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: `${top + 4}vh`, fontFamily: C.mono, fontSize: '1vw', fontWeight: 700, color, width: '10vw' }}>{isAsync ? 'ASINCRÓNICA' : 'SINCRÓNICA'}</div>
      <Box label="Sistema A" sub={!isActive ? '' : isWaiting ? '⏳ esperando…' : isAsync && phase >= 1 ? '⚙ sigue trabajando' : 'listo'} x="11vw" y={`${top}vh`} w="15vw" color={color} isDim={!isActive} />
      <Box label="Sistema B" sub={isActive && phase >= 1 && phase < 5 ? 'procesando…' : ''} x="58vw" y={`${top}vh`} w="15vw" color={PALETTE.purple} isDim={!isActive} />
      {isActive && phase === 0 && <Packet key={`r${tick}`} from={['26vw', y]} to={['58vw', y]} color={color} label="req" duration={0.8} />}
      {isActive && phase === 5 && <Packet key={`s${tick}`} from={['58vw', y]} to={['26vw', y]} color={C.ok} label={isAsync ? 'cb' : 'res'} duration={0.8} />}
      {isAsync && isActive && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', left: '76vw', top: `${top + 3}vh`, fontSize: '1vw', color: C.dim, width: '14vw' }}>
          A no se bloquea: la respuesta llega cuando llega.
        </motion.div>
      )}
      {!isAsync && isActive && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', left: '76vw', top: `${top + 3}vh`, fontSize: '1vw', color: C.dim, width: '14vw' }}>
          A queda bloqueado hasta recibir la respuesta.
        </motion.div>
      )}
    </>
  );
}

export default function IntegracionSyncAsync() {
  const step = useStep();
  const tick = useTick(700, step);
  return (
    <ThemedSlide theme={THEME} kicker="Una decisión de diseño" title="¿Sincrónica o asincrónica?" align="start">
      <Stage height="34vh">
        <Lane isAsync={false} isActive={step >= 1} top={1} tick={tick} />
        <Lane isAsync isActive={step >= 2} top={18} tick={tick} />
      </Stage>
      <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 12 }}>
        <Note k="DEPENDE">Esta decisión dependerá exclusivamente de las <b>necesidades del negocio</b> y/o <b>restricciones técnicas</b>.</Note>
      </motion.div>
    </ThemedSlide>
  );
}
