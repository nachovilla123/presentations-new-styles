import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'gRPC: pasos de implementación',
  seccion: 'Integración · APIs',
  steps: 4,
  transition: 'slide',
  notes: '1. Definición del contrato de servicio. 2. Generación del código gRPC a partir del archivo .proto, en el lenguaje deseado (el compilador protoc genera Java, Go, Ruby…). 3. Implementación del servidor en el lenguaje deseado. 4. Creación del stub del cliente que llama al servicio. Servidor y cliente pueden estar en lenguajes distintos: los une el contrato.',
};

const NOTES = [
  ['', 'Cuatro pasos, desde el contrato hasta el cliente.'],
  ['1 · DEFINIR', 'Definición del contrato de servicio en un archivo .proto.'],
  ['2 · COMPILAR', 'protoc genera el código gRPC del .proto en el lenguaje deseado.'],
  ['3 · SERVIDOR', 'Implementación del servidor en el lenguaje deseado.'],
  ['4 · CLIENTE', 'Creación del stub del cliente que llama al servicio.'],
] as const;

const LANGS = [
  { label: 'Java', y: 2 },
  { label: 'Go', y: 39 },
  { label: 'Ruby', y: 76 },
] as const;

export default function GrpcPasos() {
  const step = useStep();
  const [key, text] = NOTES[Math.min(step, 4)];
  return (
    <ThemedSlide theme={THEME} kicker="gRPC" title="Pasos de implementación" align="start">
      <Stage height="36vh">
        <WireLayer>
          <Wire x1={16} y1={50} x2={22} y2={50} color={PALETTE.blue} isActive={step >= 2} />
          {LANGS.map((lang) => (
            <Wire key={lang.label} x1={36} y1={50} x2={44} y2={lang.y + 11} color={PALETTE.purple} isActive={step >= 2} />
          ))}
          <Wire x1={57} y1={50} x2={72} y2={29} color={C.accent} isActive={step >= 3} />
          <Wire x1={57} y1={50} x2={72} y2={73} color={C.accent} isActive={step >= 4} />
        </WireLayer>
        <Box label="Archivo .proto" sub="1. definir" color={PALETTE.blue} x="0" y="39%" w="16%" h="8vh" isDim={step < 1} />
        <Box label="protoc" sub="2. compilar" color={PALETTE.purple} x="22%" y="39%" w="14%" h="8vh" isDim={step < 2} />
        {LANGS.map((lang) => (
          <Box key={lang.label} label={lang.label} sub="código generado" color={PALETTE.purple} x="44%" y={`${lang.y}%`} w="13%" h="8vh" isDim={step < 2} />
        ))}
        <Box label="Servidor gRPC" sub="3. implementar" color={C.accent} x="72%" y="18%" w="22%" h="8vh" isDim={step < 3} />
        <Box label="Cliente gRPC (stub)" sub="4. implementar" color={C.accent} x="72%" y="62%" w="22%" h="8vh" isDim={step < 4} />
        {step === 2 && LANGS.map((lang, index) => (
          <Packet key={lang.label} from={['36%', '50%']} to={['44%', `${lang.y + 11}%`]} color={PALETTE.purple} delay={0.2 + index * 0.15} />
        ))}
        {step === 3 && <Packet from={['57%', '50%']} to={['72%', '29%']} />}
        {step === 4 && <Packet from={['57%', '50%']} to={['72%', '73%']} />}
      </Stage>
      <Note k={key || undefined}>{text}</Note>
    </ThemedSlide>
  );
}
