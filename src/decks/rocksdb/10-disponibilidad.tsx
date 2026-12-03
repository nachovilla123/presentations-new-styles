import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { Box, C, Note, Stage, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Disponibilidad', seccion: 'Consistencia y disponibilidad', steps: 2 };

export default function Disponibilidad() {
  const step = useStep();
  const isProcessDown = step >= 1;
  const isHaLayer = step >= 2;

  return (
    <Slide kicker="Consistencia y disponibilidad" title="Disponibilidad" align="start">
      <Stage height="34vh">
        <Box label="Proceso de la aplicación" x="0" y="0" w="34vw" h="22vh" color={C.accent} isDead={isProcessDown}>
          <Box label="RocksDB" w="16vw" color={isProcessDown ? C.bad : C.ram} style={{ marginTop: '1.4vw' }} />
          {isProcessDown && (
            <motion.div initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ position: 'absolute', right: '1.4vw', top: '1vw', color: C.bad, fontWeight: 800, fontSize: '1.6vw' }}>
              ✕ caído
            </motion.div>
          )}
        </Box>
        <motion.div initial={false} animate={{ opacity: 1 }} style={{ position: 'absolute', left: '16vw', top: '22vh', height: '4vh', borderLeft: `2px dashed ${C.disk}` }} />
        <Box label="Disco local" x="2vw" y="26vh" w="30vw" color={C.disk} />

        <motion.div initial={false} animate={{ opacity: isHaLayer ? 1 : 0, x: isHaLayer ? 0 : 40 }} style={{ position: 'absolute', left: '42vw', top: 0, width: '44vw' }}>
          <Box label="Alta disponibilidad" w="44vw" color={C.ok}>
            <div style={{ display: 'flex', gap: '1vw', marginTop: '1.2vw' }}>
              <Box label="Réplica 1" w="13vw" color={C.ok} />
              <Box label="Réplica 2" w="13vw" color={C.ok} />
              <Box label="Failover" w="13vw" color={C.ok} />
            </div>
          </Box>
        </motion.div>
      </Stage>

      {step === 0 && <Note>Una instancia local depende del proceso de la aplicación.</Note>}
      {step === 1 && <Note color={C.bad}>Si el proceso se detiene, la instancia deja de atender solicitudes.</Note>}
      {step === 2 && <Note color={C.ok}>La alta disponibilidad requiere de una capa que gestione réplicas y el traspaso a otra instancia.</Note>}
    </Slide>
  );
}
