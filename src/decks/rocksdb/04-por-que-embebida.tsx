import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { Box, C, Note, Packet, Stage, useTick, Slide } from './parts/ui';

export const meta: SlideMeta = { title: '¿Por qué embebida?', seccion: 'Historia', steps: 2 };

interface Latency {
  label: string;
  ms: number;
  color: string;
}

const ESCENARIOS: { year: string; latencies: Latency[] }[] = [
  { year: 'Década 2000', latencies: [{ label: 'Pedido por la red', ms: 0.05, color: C.net }, { label: 'Disco rígido', ms: 10, color: C.disk }] },
  {
    year: 'Década 2010',
    latencies: [
      { label: 'Pedido por la red', ms: 0.05, color: C.net },
      { label: 'Disco SSD', ms: 0.1, color: C.disk },
      { label: 'RAM', ms: 0.0001, color: C.ram },
    ],
  },
  {
    year: 'Base embebida',
    latencies: [
      { label: 'Pedido por la red', ms: 0, color: C.net },
      { label: 'Disco SSD', ms: 0.1, color: C.disk },
      { label: 'RAM', ms: 0.0001, color: C.ram },
    ],
  },
];

/** Log scale from 0.0001 ms to 10 ms, so RAM and a hard disk fit on the same bar. */
function barWidth(ms: number): number {
  if (ms === 0) return 0;
  return ((Math.log10(ms) + 4.6) / 5.6) * 100;
}

export default function PorQueEmbebida() {
  const step = useStep();
  const tick = useTick(1100, step);
  const isEmbedded = step >= 2;
  const escenario = ESCENARIOS[step];

  return (
    <Slide kicker="Historia" title="¿Por qué una base embebida?" align="start">
      <Stage height="20vh">
        <Box label="Servidor de aplicación" color={C.accent} x="0" y="0" w={isEmbedded ? '34vw' : '20vw'} h="19vh" />
        <motion.div initial={false} animate={{ opacity: isEmbedded ? 0 : 1 }} style={{ position: 'absolute', left: '20vw', top: '9vh', width: '26vw', borderTop: `2px dashed ${C.net}` }} />
        {!isEmbedded && <Packet key={`p-${tick}`} from={['21vw', '9vh']} to={['45vw', '9vh']} color={C.net} duration={0.9} />}
        <motion.div initial={false} animate={{ opacity: isEmbedded ? 0 : 1 }} style={{ position: 'absolute', left: '27vw', top: '5vh', fontFamily: C.mono, fontSize: '1vw', color: C.net }}>
          red · 0.05 ms
        </motion.div>
        <Box label={isEmbedded ? 'Librería RocksDB' : 'Servidor de base de datos'} color={C.disk} x={isEmbedded ? '14vw' : '46vw'} y={isEmbedded ? '8vh' : '0'} w={isEmbedded ? '18vw' : '20vw'} h={isEmbedded ? '9vh' : '19vh'} />
      </Stage>

      <div style={{ marginTop: '2.2vw' }}>
        <div style={{ fontFamily: C.mono, fontSize: '1.1vw', color: C.accent, marginBottom: '0.8vw' }}>latencia</div>
        {escenario.latencies.map((latency) => (
          <div key={latency.label} style={{ display: 'grid', gridTemplateColumns: '14vw 1fr 8vw', alignItems: 'center', gap: '1vw', margin: '0.5vw 0' }}>
            <span style={{ fontSize: '1.25vw' }}>{latency.label}</span>
            <div style={{ height: '1.6vw', background: C.panel, borderRadius: 6, overflow: 'hidden' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${barWidth(latency.ms)}%` }} transition={{ type: 'spring', stiffness: 80, damping: 18 }} style={{ height: '100%', background: latency.color, borderRadius: 6 }} />
            </div>
            <span style={{ fontFamily: C.mono, fontSize: '1.1vw', color: latency.ms === 0 ? C.ok : C.dim }}>{latency.ms === 0 ? 'sin red' : `${latency.ms} ms`}</span>
          </div>
        ))}
      </div>

      {step === 0 && <Note color={C.disk}>Década 2000</Note>}
      {step === 1 && <Note color={C.net}>Década 2010</Note>}
      {step === 2 && <Note color={C.ok}>Base embebida: sin pedido por la red</Note>}
    </Slide>
  );
}
