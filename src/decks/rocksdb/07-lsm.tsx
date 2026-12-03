import { AnimatePresence, motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { Box, C, Chip, Note, Packet, Stage, useTick, Slide } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Log Structured Merge Tree',
  seccion: 'Arquitectura',
  steps: 3,
  notes: 'Mismo mecanismo que el write path de Cassandra (commit log, memtable, SSTable, compactación), pero en una sola máquina.',
};

const KEYS = ['k7', 'k2', 'k9', 'k4'];

/** Row of SST files inside a disk level. */
function Level({ name, files, color, wide }: { name: string; files: string[]; color: string; wide?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8vw', minHeight: '3.4vw' }}>
      <span style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim, width: '2.4vw' }}>{name}</span>
      <AnimatePresence mode="popLayout">
        {files.map((file) => (
          <Chip key={file} label={file} color={color} w={wide ? '15vw' : '4.6vw'} h="2.8vw" />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function Lsm() {
  const step = useStep();
  const tick = useTick(800, step);
  const writes = step === 0 ? Math.min(tick, KEYS.length) : step === 1 ? 0 : 0;
  const memtable = KEYS.slice(0, writes);
  const isFull = memtable.length === KEYS.length;
  const level0 = step === 1 ? ['SST 1', 'SST 2', 'SST 3'] : [];
  const level1 = step >= 2 ? ['SST'] : [];
  const isReading = step === 3;
  const readOrder = isReading ? tick % 3 : -1;

  return (
    <Slide kicker="Historia y características" title="Log Structured Merge Tree" align="start">
      <Stage height="36vh">
        <Box label={isReading ? 'Get(k)' : 'Put(k, v)'} x="0" y="13vh" w="11vw" color={C.accent} />
        {step === 0 && writes > 0 && writes <= KEYS.length && (
          <>
            <Packet key={`m-${tick}`} from={['11vw', '17vh']} to={['24vw', '6vh']} color={C.ram} label={KEYS[writes - 1]} duration={0.6} />
            <Packet key={`w-${tick}`} from={['11vw', '17vh']} to={['24vw', '29vh']} color={C.disk} duration={0.6} />
          </>
        )}

        <Box label="Memtable" sub="RAM" x="18vw" y="0" w="26vw" h="14vh" color={C.ram} style={{ boxShadow: readOrder === 0 ? `0 0 2vw ${C.ram}` : 'none' }}>
          <div style={{ display: 'flex', gap: '0.5vw', marginTop: '0.6vw' }}>
            <AnimatePresence>
              {memtable.map((key) => (
                <Chip key={key} label={key} color={C.ram} w="3.4vw" h="2.6vw" isGlowing={isFull} />
              ))}
            </AnimatePresence>
          </div>
        </Box>
        <Box label="WAL" sub="disco" x="18vw" y="23vh" w="26vw" h="12vh" color={C.disk} isDim={step >= 2} />

        <motion.div initial={false} animate={{ opacity: step >= 1 ? 1 : 0.25 }} style={{ position: 'absolute', left: '44.5vw', top: '6vh', fontSize: '2vw', color: C.dim }}>
          ➜
        </motion.div>

        <Box label="Archivos SST" sub="disco" x="48vw" y="0" w="38vw" h="35vh" color={C.disk}>
          <div style={{ marginTop: '1.2vw', display: 'grid', gap: '1vw' }}>
            <div style={{ borderRadius: 8, boxShadow: readOrder === 1 ? `0 0 2vw ${C.disk}` : 'none' }}>
              <Level name="L0" files={level0} color={C.disk} />
            </div>
            <div style={{ borderRadius: 8, boxShadow: readOrder === 2 ? `0 0 2vw ${C.disk}` : 'none' }}>
              <Level name="L1" files={level1} color={C.accent} wide />
            </div>
          </div>
        </Box>
      </Stage>

      {step === 0 && <Note color={C.ram}>Put escribe en la memtable y en el WAL.</Note>}
      {step === 1 && <Note color={C.disk}>Memtable llena ⇒ se guarda como archivo SST.</Note>}
      {step === 2 && <Note color={C.accent}>Se juntan varios SST en uno.</Note>}
      {step === 3 && <Note color={C.ok}>Get busca primero en la memtable y después en los SST.</Note>}
    </Slide>
  );
}
