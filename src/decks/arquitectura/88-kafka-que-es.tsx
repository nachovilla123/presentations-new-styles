import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Apache Kafka: qué es',
  seccion: 'Kafka',
  steps: 3,
  transition: 'slide',
  notes: 'Desarrollado por LinkedIn en 2011, donado a Apache en 2012. Es un sistema de mensajería de baja latencia y rendimiento distribuido. Recibe datos de sistemas de origen dispares y los pone a disposición de los sistemas de destino en tiempo real. Principales usos: mensajería con patrón publicación/subscripción; seguimiento de actividades; recopilación de métricas y telemetría de diferentes ubicaciones; desacoplamiento de dependencias e intercambio de datos asíncrono entre microservicios; procesamiento de transmisiones con Kafka Streams API o Spark; integración con Spark, Hadoop y muchas otras tecnologías de Big Data.',
};

const SOURCES = ['Web', 'Mobile', 'Sensores', 'Base de datos'];
const TARGETS = ['Microservicios', 'Analytics', 'Data lake'];
const USES = [
  { k: 'Pub/Sub', text: 'Mensajería publicación/subscripción' },
  { k: 'Actividad', text: 'Seguimiento de actividades' },
  { k: 'Métricas', text: 'Métricas y telemetría de muchas ubicaciones' },
  { k: 'Microservicios', text: 'Desacople e intercambio asíncrono' },
  { k: 'Streams', text: 'Procesamiento con Kafka Streams o Spark' },
  { k: 'Big Data', text: 'Integración con Spark, Hadoop y más' },
];

export default function KafkaQueEs() {
  const step = useStep();
  const tick = useTick(450);
  const source = tick % SOURCES.length;
  const target = tick % TARGETS.length;
  return (
    <ThemedSlide theme={THEME} kicker="Extra · Apache Kafka" title="¿Qué es Apache Kafka?" align="start">
      <Step at={1} effect="left">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1vw', marginTop: '1.2vw', fontFamily: C.mono, fontSize: '1.1vw' }}>
          <span style={{ padding: '0.3vw 0.9vw', borderRadius: 999, border: `2px solid ${PALETTE.blue}`, color: PALETTE.blue }}>2011 · LinkedIn</span>
          <span style={{ color: C.dim }}>──▶</span>
          <span style={{ padding: '0.3vw 0.9vw', borderRadius: 999, border: `2px solid ${C.accent}`, color: C.accent }}>2012 · Apache</span>
          <span style={{ marginLeft: '1vw', fontFamily: 'inherit', color: '#fff' }}>baja latencia · alto rendimiento · distribuido</span>
        </div>
      </Step>
      <Step at={2} effect="rise">
        <Stage height="24vh" style={{ marginTop: '1.2vw' }}>
          {SOURCES.map((name, index) => (
            <div key={name} style={{ position: 'absolute', left: 0, top: `${index * 6}vh`, width: '16%', padding: '0.3vw 0.6vw', borderRadius: 6, border: `1px solid ${C.line}`, fontSize: '1vw', background: C.panel }}>{name}</div>
          ))}
          <Box label="Kafka" sub="recibe y pone a disposición" x="38%" y="6vh" w="24%" />
          {TARGETS.map((name, index) => (
            <div key={name} style={{ position: 'absolute', right: 0, top: `${index * 7 + 2}vh`, width: '16%', padding: '0.3vw 0.6vw', borderRadius: 6, border: `1px solid ${C.line}`, fontSize: '1vw', background: C.panel }}>{name}</div>
          ))}
          {step >= 2 && <Packet key={`in${tick}`} from={['17%', `${source * 6 + 2}vh`]} to={['38%', '11vh']} color={C.partitions[source % 4]} duration={0.45} />}
          {step >= 2 && <Packet key={`out${tick}`} from={['62%', '11vh']} to={['83%', `${target * 7 + 4}vh`]} color={C.partitions[(tick + 1) % 4]} duration={0.45} />}
        </Stage>
      </Step>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.7vw', marginTop: '1.2vw' }}>
        {USES.map((use, index) => (
          <motion.div
            key={use.k}
            initial={false}
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 20 }}
            transition={{ duration: 0.4, delay: step >= 3 ? index * 0.08 : 0 }}
            style={{ padding: '0.6vw 0.7vw', borderRadius: 10, borderTop: `3px solid ${C.partitions[index % 4]}`, background: C.panel }}
          >
            <div style={{ fontWeight: 800, fontSize: '1.1vw', color: C.partitions[index % 4] }}>{use.k}</div>
            <div style={{ fontSize: '0.95vw', lineHeight: 1.35, marginTop: '0.2vw' }}>{use.text}</div>
          </motion.div>
        ))}
      </div>
    </ThemedSlide>
  );
}
