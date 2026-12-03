import { useState } from 'react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Btn } from './parts/apis-colas';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, useTick, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'gRPC: arquitectura',
  seccion: 'Integración · APIs',
  steps: 2,
  transition: 'slide',
  notes: 'Un servidor gRPC (en el ejemplo, un servicio C++) atiende a clientes escritos en otros lenguajes (Ruby, Android-Java). Cada cliente usa un stub gRPC generado del mismo .proto. La comunicación va por TCP/IP + HTTP/2 con Proto Request y Proto Response. Hay cuatro modos: unario (1 request, 1 response), streaming de servidor (1 request, N responses), streaming de cliente (N requests, 1 response) y streaming bidireccional (N y N).',
};

type Mode = 'unario' | 'servidor' | 'cliente' | 'bidi';
const MODES: readonly { id: Mode; label: string; req: number; res: number; note: string }[] = [
  { id: 'unario', label: 'Unario', req: 1, res: 1, note: 'Unario: un request, una response. Como una llamada a función.' },
  { id: 'servidor', label: 'Streaming de servidor', req: 1, res: 4, note: 'Streaming de servidor: un request y el servidor responde con un flujo de mensajes.' },
  { id: 'cliente', label: 'Streaming de cliente', req: 4, res: 1, note: 'Streaming de cliente: el cliente envía un flujo y el servidor responde una vez.' },
  { id: 'bidi', label: 'Bidireccional', req: 4, res: 4, note: 'Streaming bidireccional: ambos envían flujos independientes por la misma conexión HTTP/2.' },
];

const REQ = PALETTE.blue;
const RES = PALETTE.green;

export default function GrpcArquitectura() {
  const step = useStep();
  const [mode, setMode] = useState<Mode>('servidor');
  const current = MODES.find((item) => item.id === mode) ?? MODES[0];
  const tick = useTick(2800, `${step}-${mode}`);

  return (
    <ThemedSlide theme={THEME} kicker="gRPC" title="Arquitectura: stubs y servidor" align="start">
      <Stage height="38vh">
        <WireLayer>
          <Wire x1={22} y1={20} x2={64} y2={20} color={C.line} />
          <Wire x1={22} y1={76} x2={64} y2={76} color={C.line} isActive={step >= 2} />
        </WireLayer>
        <Box label="Servidor gRPC" sub="servicio C++" color={C.accent} x="0" y="0" w="22%" h="100%" isDim={step < 1} />
        <div style={{ position: 'absolute', left: '28%', top: '-1vh', width: '30%', textAlign: 'center', fontFamily: C.mono, fontSize: '0.9vw', color: C.dim }}>TCP/IP + HTTP/2</div>
        <Box label="Stub gRPC" sub="cliente Ruby" color={PALETTE.pink} x="64%" y="4%" w="24%" h="13vh" isDim={step < 1} />
        <Box label="Stub gRPC" sub="cliente Android-Java" color={PALETTE.purple} x="64%" y="60%" w="24%" h="13vh" isDim={step < 2} />
        {step >= 1 && (
          <>
            <Packet key={`r-req-${tick}`} from={['64%', '16%']} to={['22%', '16%']} color={REQ} label="rq" duration={1} />
            <Packet key={`r-res-${tick}`} from={['22%', '25%']} to={['64%', '25%']} color={RES} label="rs" duration={1} delay={1.1} />
          </>
        )}
        {step >= 2 && Array.from({ length: current.req }).map((_, index) => (
          <Packet key={`a-req-${tick}-${index}`} from={['64%', '72%']} to={['22%', '72%']} color={REQ} label="rq" duration={0.9} delay={index * 0.3} />
        ))}
        {step >= 2 && Array.from({ length: current.res }).map((_, index) => (
          <Packet key={`a-res-${tick}-${index}`} from={['22%', '82%']} to={['64%', '82%']} color={RES} label="rs" duration={0.9} delay={(current.id === 'bidi' ? 0.15 : current.req * 0.3 + 0.6) + index * 0.3} />
        ))}
        <div style={{ position: 'absolute', right: 0, top: '42%', fontFamily: C.mono, fontSize: '0.85vw', color: C.dim, textAlign: 'right' }}>
          <span style={{ color: REQ }}>■ Proto Request</span><br /><span style={{ color: RES }}>■ Proto Response</span>
        </div>
      </Stage>
      <Step at={2} effect="rise">
        <div style={{ display: 'flex', gap: '0.7vw', marginTop: '1.2vw', flexWrap: 'wrap' }}>
          {MODES.map((item) => (
            <Btn key={item.id} isActive={item.id === mode} color={PALETTE.purple} onClick={() => setMode(item.id)}>{item.label}</Btn>
          ))}
        </div>
      </Step>
      <Note k={step >= 2 ? 'MODO' : 'STUB'}>
        {step >= 2 ? current.note : 'Cada cliente usa un stub generado del mismo .proto: llama al servidor como si fuera un objeto local.'}
      </Note>
    </ThemedSlide>
  );
}
