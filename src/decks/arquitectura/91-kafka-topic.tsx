import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Packet, PALETTE, Stage, THEME, useTick, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: topic',
  seccion: 'Kafka',
  steps: 3,
  transition: 'slide',
  notes: 'Un topic es una colección de mensajes y eventos relacionados: se lo puede pensar como un registro (secuencia de eventos). Es una representación lógica que categoriza los mensajes en grupos. Se podría definir un número ilimitado de topics; los desarrolladores los definen según decisiones de arquitectura. Productor-topic es una relación N a N: un solo productor puede escribir en muchos topics y muchos consumidores pueden leer el mismo topic. Cada registro (evento) tiene: encabezados (clave/valor opcionales), clave (usada para enrutamiento), valor (carga útil serializada) y marca de tiempo (de creación o de ingesta). Clave y valor son los datos del evento de dominio.',
};

const TOPICS = ['pedidos', 'pagos', 'clicks', 'métricas'];
const PRODUCERS = [
  { name: 'Checkout', writes: [0, 1] },
  { name: 'Web', writes: [2] },
  { name: 'Sensores', writes: [3] },
];
const CONSUMERS = [
  { name: 'Facturación', reads: [0, 1] },
  { name: 'Analytics', reads: [0, 2, 3] },
];
const TOPIC_Y = (index: number) => 8 + index * 22; // % of stage
const PROD_Y = (index: number) => 14 + index * 32;
const CONS_Y = (index: number) => 25 + index * 42;

const FIELDS = [
  { name: 'Headers', text: 'clave/valor opcionales', color: PALETTE.teal },
  { name: 'Key', text: 'para enrutar', color: PALETTE.purple },
  { name: 'Value', text: 'carga útil serializada', color: PALETTE.purple },
  { name: 'Timestamp', text: 'creación o ingesta', color: PALETTE.teal },
];

export default function KafkaTopic() {
  const step = useStep();
  const tick = useTick(700);
  const writer = PRODUCERS[tick % PRODUCERS.length];
  const writeTopic = writer.writes[tick % writer.writes.length];
  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka" title="Topic" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: '2.5vw', marginTop: '1.2vw' }}>
        <Stage height="46vh" style={{ marginTop: 0 }}>
          <WireLayer>
            {PRODUCERS.flatMap((producer, p) => producer.writes.map((t) => <Wire key={`p${p}${t}`} x1={20} y1={PROD_Y(p)} x2={36} y2={TOPIC_Y(t) + 5} color={PALETTE.orange} isActive={step >= 2} />))}
            {CONSUMERS.flatMap((consumer, c) => consumer.reads.map((t) => <Wire key={`c${c}${t}`} x1={64} y1={TOPIC_Y(t) + 5} x2={80} y2={CONS_Y(c)} color={PALETTE.blue} isActive={step >= 2} />))}
          </WireLayer>
          <div style={{ position: 'absolute', left: '34%', top: 0, width: '32%', height: '100%', border: `2px dashed ${C.line}`, borderRadius: 14 }} />
          <span style={{ position: 'absolute', left: '34%', bottom: '-3vh', width: '32%', textAlign: 'center', fontFamily: C.mono, fontSize: '0.9vw', color: C.dim }}>Kafka cluster</span>
          {TOPICS.map((topic, index) => (
            <motion.div key={topic} initial={false} animate={{ opacity: step >= 1 ? 1 : 0.2 }} transition={{ delay: index * 0.1 }} style={{ position: 'absolute', left: '36%', top: `${TOPIC_Y(index)}%`, width: '28%', height: '10%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0.7vw', borderRadius: 8, background: C.panel, border: `2px solid ${C.partitions[index]}`, fontFamily: C.mono, fontSize: '1.05vw' }}>
              <span>{topic}</span>
              <span style={{ display: 'flex', gap: 3 }}>{[0, 1, 2].map((n) => <i key={n} style={{ width: '0.6vw', height: '0.6vw', borderRadius: 2, background: C.partitions[index] }} />)}</span>
            </motion.div>
          ))}
          {PRODUCERS.map((producer, index) => (
            <motion.div key={producer.name} initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} style={{ position: 'absolute', left: 0, top: `calc(${PROD_Y(index)}% - 2vh)`, width: '20%', padding: '0.3vw 0', textAlign: 'center', borderRadius: 6, background: PALETTE.orange, color: '#0f1626', fontWeight: 700, fontSize: '1vw' }}>{producer.name}</motion.div>
          ))}
          {CONSUMERS.map((consumer, index) => (
            <motion.div key={consumer.name} initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} style={{ position: 'absolute', right: 0, top: `calc(${CONS_Y(index)}% - 2vh)`, width: '20%', padding: '0.3vw 0', textAlign: 'center', borderRadius: 6, background: PALETTE.blue, color: '#0f1626', fontWeight: 700, fontSize: '1vw' }}>{consumer.name}</motion.div>
          ))}
          {step >= 2 && <Packet key={tick} from={['20%', `${PROD_Y(PRODUCERS.indexOf(writer))}%`]} to={['36%', `${TOPIC_Y(writeTopic) + 5}%`]} color={C.partitions[writeTopic]} duration={0.5} />}
          {step >= 2 && <div style={{ position: 'absolute', left: 0, bottom: '-3vh', fontFamily: C.mono, fontSize: '0.95vw', color: C.accent }}>productor ⟷ topic: N a N</div>}
        </Stage>
        <div>
          <div style={{ fontSize: '1.2vw', lineHeight: 1.45, opacity: step >= 3 ? 0.55 : 1, transition: 'opacity 0.4s' }}>
            {step < 2 ? 'Una categoría lógica de mensajes. Los define el equipo según la arquitectura, sin límite de cantidad.' : 'Un productor escribe en muchos topics; muchos consumidores leen el mismo topic.'}
          </div>
          <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 20 }} style={{ marginTop: '1.2vw', padding: '0.9vw', border: `2px solid ${C.line}`, borderRadius: 12 }}>
            <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, marginBottom: '0.5vw' }}>estructura de un registro / evento</div>
            {FIELDS.map((field, index) => (
              <motion.div key={field.name} initial={false} animate={{ opacity: step >= 3 ? 1 : 0, x: step >= 3 ? 0 : 20 }} transition={{ delay: step >= 3 ? 0.2 + index * 0.15 : 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.8vw', marginTop: '0.5vw' }}>
                <span style={{ width: '9vw', padding: '0.4vw 0', textAlign: 'center', borderRadius: 6, border: `2px dashed ${field.color}`, background: `${field.color}33`, fontWeight: 700, fontSize: '1.1vw' }}>{field.name}</span>
                <span style={{ fontSize: '1.05vw', color: C.dim }}>{field.text}</span>
              </motion.div>
            ))}
            <div style={{ marginTop: '0.6vw', fontFamily: C.mono, fontSize: '0.85vw', color: PALETTE.purple }}>Key + Value = datos del evento de dominio</div>
          </motion.div>
        </div>
      </div>
    </ThemedSlide>
  );
}
