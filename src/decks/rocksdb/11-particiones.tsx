import { motion } from 'motion/react';
import { Step, type SlideMeta } from '../../deck';
import { Box, C, Stage, Title, Slide } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Tolerancia a particiones',
  seccion: 'Consistencia y disponibilidad',
  steps: 1,
  notes:
    'No aplica. Una partición de red es cuando se corta la comunicación entre servidores de una base distribuida. RocksDB corre dentro de un solo proceso, en una sola máquina, y no se comunica con otros nodos: si no hay red, no hay nada que se pueda partir.',
};

export default function Particiones() {
  return (
    <Slide kicker="Consistencia y disponibilidad" title="Tolerancia a particiones de red" align="start">
      <Stage height="26vh">
        <div style={{ position: 'absolute', left: 0, top: 0, fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>base distribuida</div>
        <Box label="Nodo A" x="0" y="4vh" w="11vw" color={C.net} />
        <Box label="Nodo B" x="24vw" y="4vh" w="11vw" color={C.net} />
        <Box label="Nodo C" x="12vw" y="17vh" w="11vw" color={C.net} isDim />
        <div style={{ position: 'absolute', left: '11vw', top: '7vh', width: '13vw', borderTop: `2px dashed ${C.net}` }} />
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{ position: 'absolute', left: '19vw', top: '11vh', color: C.bad, fontWeight: 700, fontSize: '1.5vw' }}
        >
          ✂
        </motion.div>

        <div style={{ position: 'absolute', left: '50vw', top: 0, fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>RocksDB</div>
        <Box label="Un solo proceso" x="50vw" y="4vh" w="20vw" h="17vh" color={C.accent} />
      </Stage>
      <Step at={1} effect="stamp">
        <div style={{ marginTop: '2vw', color: C.accent }}>
          <Title size="clamp(40px, 6vw, 120px)" color={C.accent}>No aplica, es local.</Title>
        </div>
      </Step>
    </Slide>
  );
}
