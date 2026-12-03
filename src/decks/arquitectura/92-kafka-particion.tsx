import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Log, Note, Packet, PALETTE, Stage, THEME, useTick, type LogCell, type LogPointer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: partición',
  seccion: 'Kafka',
  steps: 4,
  transition: 'slide',
  notes: 'La partición es un log persistente para los registros de datos. Para lograr escalabilidad hay que dividir los topics en partes más pequeñas (particiones), asignarlas a diferentes brokers del clúster y replicar la misma partición en diferentes brokers. Cada partición tiene un orden estricto. Los nuevos registros solo se agregan al final; no se realizan cambios en los registros antiguos (inmutables). Escritura/lectura: el productor escribe al final; cada consumidor lee desde su propio offset (desplazamiento), por ejemplo A en 2 y B en 9. Particiones repartidas entre brokers, cada broker maneja muchas particiones, cada partición se almacena en el disco del broker, y el topic tiene una política de retención configurable.',
};

const TOPICS = ['Topic A', 'Topic B', 'Topic C', 'Topic D', 'Topic E', '⋮', 'Topic Z'];
const PARTITIONS = ['Partition 0', 'Partition 1', 'Partition 2', 'Partition 3', '⋮', 'Partition N'];
const BROKER_OF = ['B1', 'B2', 'B3', 'B1', '', 'B2'];
const SLOTS = 15;
const CELL = 2.9;
const PITCH = CELL + 0.45;

export default function KafkaParticion() {
  const step = useStep();
  const stepTick = useTick(500, step);
  const isSplit = step >= 1;
  const count = step < 2 ? 0 : step === 2 ? Math.min(12, 1 + stepTick) : Math.min(SLOTS, 12 + Math.floor(stepTick / 3));
  const cells: LogCell[] = Array.from({ length: count }, (_, index) => ({ id: index, label: String(index), color: PALETTE.green, isGlowing: index === count - 1 }));
  const pointers: LogPointer[] = step >= 3 ? [{ at: 2, label: 'Consumer A · offset 2', color: PALETTE.green }, { at: 9, label: 'Consumer B · offset 9', color: PALETTE.teal }] : [];
  const isWriting = step >= 3 && count < SLOTS && stepTick % 3 === 0;
  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka" title="Partición: solo agregar" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.7fr', gap: '2vw', marginTop: '1.2vw' }}>
        <Stage height="40vh" style={{ marginTop: 0 }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: '44%', height: '100%', border: `2px dashed ${C.line}`, borderRadius: 14, padding: '1vh 0.6vw', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '0.9vh' }}>
            {TOPICS.map((topic) => (
              <div key={topic} style={{ height: '3.6vh', display: 'grid', placeItems: 'center', borderRadius: 5, fontFamily: C.mono, fontSize: '0.9vw', background: topic === 'Topic D' && isSplit ? PALETTE.green : topic === '⋮' ? 'transparent' : C.panel, color: topic === 'Topic D' && isSplit ? '#0f1626' : '#fff', fontWeight: topic === 'Topic D' ? 700 : 400, transition: 'background 0.4s' }}>{topic}</div>
            ))}
            <span style={{ marginTop: 'auto', textAlign: 'center', fontFamily: C.mono, fontSize: '0.8vw', color: C.dim }}>Kafka cluster</span>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
            <motion.path d="M44 38 L56 8 M44 38 L56 92" stroke={PALETTE.purple} strokeWidth={0.6} strokeDasharray="2 1.5" fill="none" initial={false} animate={{ pathLength: isSplit ? 1 : 0, opacity: isSplit ? 1 : 0 }} transition={{ duration: 0.6 }} />
          </svg>
          <motion.div initial={false} animate={{ opacity: isSplit ? 1 : 0, scale: isSplit ? 1 : 0.6, x: isSplit ? 0 : -40 }} transition={{ duration: 0.5 }} style={{ position: 'absolute', left: '56%', top: '8%', width: '44%', height: '84%', borderRadius: 14, border: `2px solid ${PALETTE.green}`, background: 'rgb(184 243 92 / 0.08)', padding: '0.8vh 0.5vw', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '0.7vh' }}>
            {PARTITIONS.map((partition, index) => (
              <div key={partition} style={{ height: '3.5vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0.4vw', borderRadius: 5, fontFamily: C.mono, fontSize: '0.8vw', background: partition === '⋮' ? 'transparent' : C.panel }}>
                <span>{partition.replace('Partition', 'P')}</span>
                <motion.span initial={false} animate={{ opacity: step >= 4 && BROKER_OF[index] ? 1 : 0 }} style={{ color: C.accent }}>{BROKER_OF[index]}</motion.span>
              </div>
            ))}
            <span style={{ marginTop: 'auto', textAlign: 'center', fontFamily: C.mono, fontSize: '0.8vw', color: PALETTE.green }}>Topic D</span>
          </motion.div>
        </Stage>
        <Stage height="40vh" style={{ marginTop: 0 }}>
          <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0 }} style={{ position: 'absolute', left: `${11 * PITCH}vw`, top: 0, padding: '0.35vw 0.9vw', borderRadius: 6, background: PALETTE.purple, color: '#0f1626', fontWeight: 700, fontSize: '1vw' }}>Producer · escribe al final</motion.div>
          {isWriting && <Packet key={stepTick} from={[`${12 * PITCH}vw`, '4vh']} to={[`${count * PITCH + CELL / 2}vw`, '15.5vh']} color={PALETTE.purple} duration={0.45} />}
          <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} style={{ position: 'absolute', left: 0, top: '6vh', fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>▼ primera entrada</motion.div>
          <div style={{ position: 'absolute', left: 0, top: '10vh', opacity: step >= 2 ? 1 : 0.25, transition: 'opacity 0.4s' }}>
            <Log cells={cells} slots={SLOTS} cell={CELL} pointers={pointers} title="Topic D · Partition 0" titleColor={PALETTE.green} />
          </div>
          <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} style={{ position: 'absolute', left: 0, top: '28vh', width: `${SLOTS * PITCH}vw`, borderTop: `2px dashed ${C.bad}`, fontFamily: C.mono, fontSize: '0.85vw', color: C.bad, textAlign: 'right', paddingTop: '0.3vw' }}>tiempo ▶</motion.div>
        </Stage>
      </div>
      {step <= 1 && <Note k={step === 0 ? 'ESCALAR' : 'PARTICIONES'} color={PALETTE.green}>{step === 0 ? 'Un topic vive en los brokers. Para escalar, se divide en partes más chicas.' : 'Topic D se divide en particiones: cada una es un log persistente con orden estricto.'}</Note>}
      {step === 2 && <Note k="INMUTABLE" color={PALETTE.purple}>Los registros solo se agregan al final. Una vez escritos, no se pueden modificar.</Note>}
      {step === 3 && <Note k="OFFSET" color={PALETTE.teal}>Cada mensaje se identifica por su desplazamiento. Cada consumidor lee desde el suyo.</Note>}
      {step === 4 && <Note k="BROKERS">Particiones repartidas (y replicadas) entre brokers, en su disco. El topic tiene retención configurable.</Note>}
    </ThemedSlide>
  );
}
