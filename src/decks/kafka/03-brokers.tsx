import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Stage } from './parts/ui';

export const meta: SlideMeta = { title: 'Broker, cluster y replicación', seccion: 'Estructura', steps: 3, transition: 'slide' };

interface Replica { partition: number; isLeader: boolean }

/** Placement of each partition's replicas per broker; broker 2 dies at step 3 and followers get promoted. */
function placement(step: number): Replica[][] {
  if (step < 1) return [[], [], []];
  if (step < 2) return [[{ partition: 0, isLeader: true }], [{ partition: 1, isLeader: true }], [{ partition: 2, isLeader: true }]];
  if (step < 3) {
    return [
      [{ partition: 0, isLeader: true }, { partition: 1, isLeader: false }, { partition: 2, isLeader: false }],
      [{ partition: 1, isLeader: true }, { partition: 2, isLeader: false }, { partition: 0, isLeader: false }],
      [{ partition: 2, isLeader: true }, { partition: 0, isLeader: false }, { partition: 1, isLeader: false }],
    ];
  }
  return [
    [{ partition: 0, isLeader: true }, { partition: 1, isLeader: true }, { partition: 2, isLeader: false }],
    [],
    [{ partition: 2, isLeader: true }, { partition: 0, isLeader: false }, { partition: 1, isLeader: false }],
  ];
}

const CAPTIONS = [
  { k: 'CLUSTER', text: 'Un broker es un servidor Kafka. Varios brokers forman un cluster y se reparten los datos.' },
  { k: 'PARTICIONES', text: 'Cada partición vive en un broker. Los clientes arrancan con una lista (brokers: [...]) y descubren el resto.' },
  { k: 'RÉPLICAS', text: 'Cada partición se copia en otros brokers: una réplica es líder (lee y escribe), las demás son followers del ISR.' },
  { k: 'CAE UN BROKER', text: 'Si el líder cae, un follower del ISR toma su lugar. Con acks=-1 no se pierde nada confirmado.' },
] as const;

export default function Brokers() {
  const step = useStep();
  const replicas = placement(step);
  const caption = CAPTIONS[step];
  return (
    <ThemedSlide theme="isometric" kicker="Conceptos 01 y 12" title="Brokers, particiones y réplicas" align="start">
      <Stage height="31vh">
        {[0, 1, 2].map((broker) => {
          const isDead = step >= 3 && broker === 1;
          return (
            <Box key={broker} label={`Broker ${broker + 1}`} sub={isDead ? 'caído ✕' : 'servidor Kafka'} x={`${broker * 33 + 1.5}%`} y="0" w="29%" h="29vh" isDead={isDead}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55vw', marginTop: '0.9vw' }}>
                {replicas[broker].map((replica) => (
                  <div
                    key={replica.partition}
                    style={{
                      padding: '0.5vw 0.8vw', borderRadius: 8, fontFamily: C.mono, fontSize: '1.1vw', fontWeight: 700, color: replica.isLeader ? '#0f1626' : C.partitions[replica.partition],
                      background: replica.isLeader ? C.partitions[replica.partition] : 'transparent',
                      border: `2px ${replica.isLeader ? 'solid' : 'dashed'} ${C.partitions[replica.partition]}`,
                      transition: 'background 0.5s, color 0.5s',
                    }}
                  >
                    P{replica.partition} {replica.isLeader ? '★ líder' : 'follower'}
                  </div>
                ))}
              </div>
            </Box>
          );
        })}
      </Stage>
      <Note k={caption.k} color={step >= 3 ? C.bad : C.accent}>{caption.text}</Note>
    </ThemedSlide>
  );
}
