import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Caption, Hi, StepBullets } from './parts/apis-colas';
import { C, Mono, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'gRPC: HTTP/2 y Protobuf',
  seccion: 'Integración · APIs',
  steps: 4,
  transition: 'slide',
  notes: 'Desarrollado por Google en 2015 (hoy en la Cloud Native Computing Foundation). Transporta flujos de datos mediante HTTP/2. Gestiona la estructura y la distribución de los datos con Protocol Buffers (archivos de texto plano con extensión .proto). Los flujos viajan como datos binarios compactos que surgen de la serialización y deserialización. Protobuf es un formato de intercambio desarrollado para uso interno en Google y liberado como código abierto en 2008: permite almacenar e intercambiar datos estructurados aunque los programas estén compilados en lenguajes distintos.',
};

const JSON_TEXT = '{"name":"Luke","id":1,"email":"luke@sw.dev"}';
const PROTO_BYTES = '0a 04 4c 75 6b 65 10 01 1a 0b 6c 75 6b 65 40 73 77 2e 64 65 76'.split(' ');
const STREAMS = [PALETTE.blue, PALETTE.pink, PALETTE.green] as const;

/** One TCP connection carrying several interleaved HTTP/2 streams. */
function Http2Pipe() {
  return (
    <div>
      <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim, marginBottom: '0.5vw' }}>1 conexión TCP · varios streams a la vez</div>
      <div style={{ position: 'relative', height: '4.2vw', borderRadius: '2.1vw', border: `2px solid ${C.line}`, background: C.panel, overflow: 'hidden' }}>
        {Array.from({ length: 6 }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ left: '-5%' }}
            animate={{ left: '105%' }}
            transition={{ duration: 3, ease: 'linear', repeat: Infinity, delay: index * 0.5 }}
            style={{ position: 'absolute', top: '0.9vw', width: '2.2vw', height: '2.2vw', marginLeft: '-1.1vw', borderRadius: 6, background: STREAMS[index % 3], color: '#0f1626', fontFamily: C.mono, fontSize: '0.8vw', fontWeight: 700, display: 'grid', placeItems: 'center' }}
          >
            s{(index % 3) + 1}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function GrpcHttp2Protobuf() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="gRPC" title="HTTP/2 + Protocol Buffers" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3vw' }}>
        <StepBullets
          fontSize="1.4vw"
          items={[
            <>Desarrollado por <Hi>Google</Hi> en 2015 (hoy en la CNCF).</>,
            <>Transporta flujos de datos sobre <Hi>HTTP/2</Hi>.</>,
            <>Estructura los datos con <Hi>Protocol Buffers</Hi>: archivos de texto plano <Mono>.proto</Mono>, independientes del lenguaje.</>,
            <>Viajan <Hi>datos binarios compactos</Hi>, fruto de serializar y deserializar.</>,
          ]}
        />
        <div style={{ display: 'grid', gap: '1.6vw', alignContent: 'start', marginTop: '1.4vw' }}>
          <Step at={2} effect="rise">
            <Http2Pipe />
          </Step>
          <Step at={4} effect="rise">
            <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim, marginBottom: '0.4vw' }}>el mismo Person, serializado</div>
            <div style={{ display: 'grid', gap: '0.6vw' }}>
              <div>
                <div style={{ fontSize: '1vw', color: PALETTE.orange, fontWeight: 700 }}>JSON · {JSON_TEXT.length} bytes</div>
                <motion.div initial={false} animate={{ width: step >= 4 ? '100%' : '0%' }} transition={{ duration: 0.8 }} style={{ height: '0.6vw', background: PALETTE.orange, borderRadius: 4, margin: '0.25vw 0' }} />
                <code style={{ fontFamily: C.mono, fontSize: '0.85vw', color: '#fff', wordBreak: 'break-all' }}>{JSON_TEXT}</code>
              </div>
              <div>
                <div style={{ fontSize: '1vw', color: PALETTE.teal, fontWeight: 700 }}>Protobuf · {PROTO_BYTES.length} bytes</div>
                <motion.div initial={false} animate={{ width: step >= 4 ? `${(PROTO_BYTES.length / JSON_TEXT.length) * 100}%` : '0%' }} transition={{ duration: 0.8, delay: 0.3 }} style={{ height: '0.6vw', background: PALETTE.teal, borderRadius: 4, margin: '0.25vw 0' }} />
                <code style={{ fontFamily: C.mono, fontSize: '0.85vw', color: '#fff' }}>{PROTO_BYTES.join(' ')}</code>
              </div>
            </div>
            <Caption>los nombres de campo no viajan: solo el número de campo (1, 2, 3) y el valor</Caption>
          </Step>
        </div>
      </div>
    </ThemedSlide>
  );
}
