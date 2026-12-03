import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: replicación',
  seccion: 'Kafka',
  steps: 4,
  transition: 'slide',
  notes: 'Cada topic tiene un número configurable de réplicas (factor de replicación); el valor predeterminado es 3. Una de esas réplicas se llama partición líder. Los datos que se producen para un topic son recibidos en la partición líder. Los brokers con particiones seguidoras contactan al broker con la partición líder para mantenerse actualizados. Las réplicas que están al día forman el ISR (in-sync replicas). Si el broker que tiene al líder cae, una réplica del ISR pasa a ser líder y el sistema sigue funcionando.',
};

const COLOR = [PALETTE.green, PALETTE.orange, PALETTE.blue];
// Replicas per broker, as in the original diagram (factor 3, brokers 101–104).
const LAYOUT: { p: number; r: string }[][] = [
  [{ p: 0, r: 'L' }, { p: 1, r: 'R2' }, { p: 2, r: 'R1' }],
  [{ p: 2, r: 'L' }, { p: 0, r: 'R2' }],
  [{ p: 1, r: 'R1' }, { p: 2, r: 'R2' }],
  [{ p: 1, r: 'L' }, { p: 0, r: 'R1' }],
];
const BROKER_X = (index: number) => 17 + index * 21; // % left
const CENTER_X = (index: number) => BROKER_X(index) + 9.5;
const ROW_Y = (row: number) => 7 + row * 4.6; // vh, centre of a replica pill

export default function KafkaReplicacion() {
  const step = useStep();
  const tick = useTick(1000, step);
  const isDown = step >= 4;
  const roleOf = (broker: number, replica: { p: number; r: string }) => (isDown && broker === 3 && replica.p === 0 ? 'L' : replica.r);
  const p0Leader = isDown ? 3 : 0;
  const p0LeaderRow = isDown ? 1 : 0;
  const followers = isDown ? [{ b: 1, row: 1 }] : [{ b: 1, row: 1 }, { b: 3, row: 1 }];
  const phase = tick % 2;
  const isr = [
    { p: 0, leader: isDown ? 104 : 101, isr: isDown ? '{104, 102}' : '{101, 102, 104}' },
    { p: 1, leader: 104, isr: isDown ? '{104, 103}' : '{104, 103, 101}' },
    { p: 2, leader: 102, isr: isDown ? '{102, 103}' : '{102, 101, 103}' },
  ];
  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka · Replicación" title="Líder y seguidoras" align="start">
      <Stage height="27vh">
        <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0 }} style={{ position: 'absolute', left: 0, top: '6vh', width: '13%' }}>
          <Box label="Producer" sub="escribe en el líder" color={PALETTE.purple} w="100%" />
        </motion.div>
        {LAYOUT.map((replicas, broker) => {
          const isDead = isDown && broker === 0;
          return (
            <Box key={broker} label={`Broker ${101 + broker}`} sub={isDead ? 'caído ✕' : undefined} x={`${BROKER_X(broker)}%`} y="0" w="19%" h="27vh" color="#d9dde6" isDead={isDead}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1vh', marginTop: isDead ? '0.4vh' : '1.6vh' }}>
                {replicas.map((replica) => {
                  const role = roleOf(broker, replica);
                  const isLeader = step >= 2 && role === 'L';
                  const color = COLOR[replica.p];
                  return (
                    <motion.div
                      key={replica.p}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: step >= 1 ? 1 : 0, scale: step >= 1 ? 1 : 0.6 }}
                      transition={{ duration: 0.4, delay: broker * 0.08 }}
                      style={{ height: '3.6vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0.6vw', borderRadius: 6, fontFamily: C.mono, fontWeight: 700, fontSize: '0.95vw', background: isLeader ? color : 'transparent', color: isLeader ? '#0f1626' : color, border: `2px ${isLeader ? 'solid' : 'dashed'} ${color}`, transition: 'background 0.5s, color 0.5s' }}
                    >
                      <span>Partition {replica.p}</span>
                      <span>{isLeader ? '★ L' : step >= 2 ? (role === 'L' ? 'L' : 'F') : role}</span>
                    </motion.div>
                  );
                })}
              </div>
            </Box>
          );
        })}
        {step >= 3 && phase === 0 && <Packet key={`w${tick}`} from={['13%', '10vh']} to={[`${BROKER_X(p0Leader)}%`, `${ROW_Y(p0LeaderRow)}vh`]} color={COLOR[0]} label="m" duration={0.7} />}
        {step >= 3 && phase === 1 && followers.map((follower) => (
          <Packet key={`f${tick}-${follower.b}`} from={[`${CENTER_X(p0Leader)}%`, `${ROW_Y(p0LeaderRow)}vh`]} to={[`${CENTER_X(follower.b)}%`, `${ROW_Y(follower.row)}vh`]} color={COLOR[0]} duration={0.8} />
        ))}
      </Stage>
      <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1vw', marginTop: '1.4vw', fontFamily: C.mono, fontSize: '1vw' }}>
        {isr.map((row) => (
          <div key={row.p} style={{ padding: '0.5vw 0.8vw', borderRadius: 8, background: C.panel, borderLeft: `4px solid ${COLOR[row.p]}` }}>
            <span style={{ color: COLOR[row.p], fontWeight: 700 }}>P{row.p}</span> · líder {row.leader} · ISR <span style={{ color: isDown && row.p === 0 ? C.accent : '#fff' }}>{row.isr}</span>
          </div>
        ))}
      </motion.div>
      {step === 0 && <Note k="CLÚSTER">Cuatro brokers y un topic con tres particiones.</Note>}
      {step === 1 && <Note k="FACTOR DE REPLICACIÓN">Configurable por topic; por defecto 3: cada partición existe en tres brokers.</Note>}
      {step === 2 && <Note k="LÍDER">Una de las réplicas es la partición líder; las demás son seguidoras (F).</Note>}
      {step === 3 && <Note k="SINCRONIZACIÓN" color={PALETTE.purple}>El productor escribe en el líder; las seguidoras lo contactan para mantenerse al día (ISR).</Note>}
      {step === 4 && <Note k="CAE EL BROKER 101" color={C.bad}>La réplica de P0 en el 104 estaba en el ISR: pasa a ser líder y nadie pierde datos.</Note>}
    </ThemedSlide>
  );
}
