import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: arquitectura y Zookeeper',
  seccion: 'Kafka',
  steps: 4,
  transition: 'slide',
  notes: 'Componentes principales. Brokers: un clúster de Kafka consta de uno o más servidores (brokers) que ejecutan procesos de Kafka; los datos se centralizan y almacenan en los brokers, cada uno con su almacenamiento local; están conectados en red y actúan como un único clúster. Productores: cualquier programa, sensor, dato o flujo de información que escribe en el clúster. Consumidores: servicios/procesos que leen datos del clúster para producir informes, paneles, conocimientos y procesos comerciales; la relación productores-consumidores es de muchos a muchos y están totalmente desacoplados. Zookeeper: Kafka lo usa para gestionar el consenso sobre partes del estado distribuido del clúster (por ejemplo, que todos los brokers acuerden cuál es el broker líder). Usos: almacenamiento y gestión de metadatos del clúster, elección del broker líder y coordinación distribuida, detección y recuperación de fallos, almacenamiento y gestión de accesos. (Dato extra: las versiones modernas de Kafka reemplazan Zookeeper por KRaft, un consenso interno.)',
};

const BROKERS = ['Broker 1', 'Broker 2', 'Broker 3', 'Broker N'];
const PRODUCER_Y = [12, 19.5, 27, 34.5];

const NOTES = [
  { k: 'BROKERS', color: PALETTE.green, text: 'Uno o más servidores con almacenamiento local, conectados en red: actúan como un único clúster.' },
  { k: 'PRODUCTORES', color: PALETTE.orange, text: 'Cualquier programa, sensor o flujo de datos que escribe en el clúster.' },
  { k: 'CONSUMIDORES', color: PALETTE.blue, text: 'Leen del clúster para informes, paneles y procesos. Relación N a N, totalmente desacoplados.' },
  { k: 'ZOOKEEPER', color: '#d9dde6', text: 'Consenso del clúster: metadatos, elección del broker líder, detección de fallos y accesos.' },
  { k: 'FALLA', color: C.bad, text: 'Cae el Broker 1: Zookeeper lo detecta y el clúster acuerda un nuevo líder.' },
] as const;

function Small({ label, color, x, y, isShown, width = '13%' }: { label: string; color: string; x: string; y: string; isShown: boolean; width?: string }) {
  return (
    <motion.div initial={false} animate={{ opacity: isShown ? 1 : 0, scale: isShown ? 1 : 0.8 }} style={{ position: 'absolute', left: x, top: y, width, padding: '0.35vw 0', textAlign: 'center', borderRadius: 6, background: color, color: '#0f1626', fontWeight: 700, fontSize: '1vw' }}>
      {label}
    </motion.div>
  );
}

export default function KafkaArquitectura() {
  const step = useStep();
  const tick = useTick(500);
  const isFailed = step >= 4;
  const leader = isFailed ? 1 : 0;
  const note = NOTES[step];
  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka" title="Arquitectura principal" align="start">
      <Stage height="45vh" style={{ marginTop: "2.4vw" }}>
        {/* Zookeeper ensemble */}
        <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0, boxShadow: isFailed && tick % 2 === 0 ? '0 0 1.4vw #d9dde6' : '0 0 0 transparent' }} style={{ position: 'absolute', left: '30%', top: 0, width: '40%', height: '7.5vh', border: `2px dashed ${C.line}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 0.6vw', boxSizing: 'border-box' }}>
          <span style={{ position: 'absolute', top: '-1.2vw', left: '0.6vw', fontFamily: C.mono, fontSize: '0.8vw', color: C.dim }}>Zookeeper ensemble</span>
          {[1, 2, 3].map((n) => (
            <span key={n} style={{ padding: '0.3vw 0.8vw', borderRadius: 6, background: '#d9dde6', color: '#0f1626', fontWeight: 700, fontSize: '0.95vw' }}>Zookeeper {n}</span>
          ))}
        </motion.div>
        <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0 }} style={{ position: 'absolute', left: '50%', top: '7.5vh', height: '3.5vh', borderLeft: `2px solid ${C.line}` }} />
        {/* Cluster */}
        <div style={{ position: 'absolute', left: '38%', top: '11vh', width: '24%', height: '31vh', border: `2px solid ${PALETTE.green}`, borderRadius: 18, boxSizing: 'border-box', padding: '1.2vh 1vw', display: 'flex', flexDirection: 'column', gap: '1.1vh' }}>
          {BROKERS.map((name, index) => {
            const isDead = isFailed && index === 0;
            return (
              <motion.div key={name} initial={false} animate={{ opacity: isDead ? 0.3 : 1 }} style={{ height: '5.2vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0.8vw', borderRadius: 8, background: isDead ? 'transparent' : PALETTE.green, border: `2px solid ${isDead ? C.bad : PALETTE.green}`, color: isDead ? C.bad : '#0f1626', fontWeight: 700, fontSize: '1.05vw' }}>
                <span>{name}{isDead ? ' ✕' : ''}</span>
                <span style={{ fontSize: '0.9vw' }}>{step >= 3 && index === leader ? '★ líder' : '🛢'}</span>
              </motion.div>
            );
          })}
          <span style={{ position: 'absolute', bottom: '-3.2vh', left: 0, right: 0, textAlign: 'center', fontFamily: C.mono, fontSize: '0.9vw', color: PALETTE.green }}>Kafka cluster</span>
        </div>
        {/* Producers / consumers */}
        {PRODUCER_Y.map((y) => (
          <Small key={`p${y}`} label="Producer" color={PALETTE.orange} x="0" y={`${y}vh`} isShown={step >= 1} />
        ))}
        {PRODUCER_Y.map((y) => (
          <Small key={`c${y}`} label="Consumer" color={PALETTE.blue} x="87%" y={`${y}vh`} isShown={step >= 2} />
        ))}
        <motion.span initial={false} animate={{ opacity: step >= 1 ? 1 : 0 }} style={{ position: 'absolute', left: '20%', top: '6vh', fontFamily: C.mono, fontSize: '1vw', color: PALETTE.orange }}>write data ▶</motion.span>
        <motion.span initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} style={{ position: 'absolute', left: '71%', top: '6vh', fontFamily: C.mono, fontSize: '1vw', color: PALETTE.blue }}>poll data ▶</motion.span>
        {step >= 1 && <Packet key={`w${tick}`} from={['13%', `${PRODUCER_Y[tick % 4] + 2}vh`]} to={['38%', `${PRODUCER_Y[(tick + 1) % 4] + 2}vh`]} color={PALETTE.orange} duration={0.5} />}
        {step >= 2 && <Packet key={`r${tick}`} from={['62%', `${PRODUCER_Y[(tick + 2) % 4] + 2}vh`]} to={['87%', `${PRODUCER_Y[(tick + 3) % 4] + 2}vh`]} color={PALETTE.blue} duration={0.5} />}
      </Stage>
      <Note k={note.k} color={note.color}>{note.text}</Note>
    </ThemedSlide>
  );
}
