import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, useTick, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'GraphQL vs REST: arquitectura',
  seccion: 'Integración · APIs',
  steps: 2,
  transition: 'slide',
  notes: 'Cliente de una API REST: para armar una pantalla con juegos, equipos y jugadores llama a tres endpoints distintos, cada uno con su base de datos. Cliente de una API GraphQL: hace una sola consulta (juegos - equipos - jugadores) a la capa GraphQL, que resuelve contra cada fuente de datos del lado del servidor.',
};

const ENTITIES = ['Juegos', 'Equipos', 'Jugadores'] as const;
const REST_X = [0, 16, 32] as const;
const GQL_X = [54, 70, 86] as const;
const W = 14;

export default function GraphqlVsRestArquitectura() {
  const step = useStep();
  const tick = useTick(3000, step);
  const rest = PALETTE.green;
  const gql = PALETTE.pink;
  return (
    <ThemedSlide theme={THEME} kicker="GraphQL vs REST" title="Muchos endpoints o una sola puerta" align="start">
      <Stage height="42vh">
        <WireLayer>
          {REST_X.map((x) => (
            <g key={x}>
              <Wire x1={23} y1={17} x2={x + W / 2} y2={38} color={rest} isActive={step >= 1} />
              <Wire x1={x + W / 2} y1={55} x2={x + W / 2} y2={78} color={rest} isActive={step >= 1} />
            </g>
          ))}
          <Wire x1={77} y1={17} x2={77} y2={38} color={gql} isActive={step >= 2} />
          {GQL_X.map((x) => (
            <Wire key={x} x1={77} y1={55} x2={x + W / 2} y2={78} color={gql} isActive={step >= 2} />
          ))}
          <line x1={50} y1={0} x2={50} y2={100} stroke={C.line} strokeWidth={0.2} />
        </WireLayer>
        <Box label="Cliente REST" color={rest} x="15%" y="0" w="16%" h="7vh" isDim={step < 1} />
        {REST_X.map((x, index) => (
          <Box key={x} label={ENTITIES[index]} sub={`/${ENTITIES[index].toLowerCase()}`} color={rest} x={`${x}%`} y="38%" w={`${W}%`} h="7vh" isDim={step < 1} />
        ))}
        <Box label="Cliente GraphQL" color={gql} x="69%" y="0" w="16%" h="7vh" isDim={step < 2} />
        <Box label="GraphQL" sub="un endpoint" color={gql} x="69%" y="38%" w="16%" h="7vh" isDim={step < 2} />
        {[...REST_X, ...GQL_X].map((x, index) => (
          <Box key={`db-${x}`} label="DB" sub={ENTITIES[index % 3].toLowerCase()} color={PALETTE.blue} x={`${x}%`} y="78%" w={`${W}%`} h="7vh" isDim={index < 3 ? step < 1 : step < 2} />
        ))}
        {step >= 1 && REST_X.map((x, index) => (
          <Packet key={`r-${tick}-${x}`} from={['23%', '17%']} to={[`${x + W / 2}%`, '38%']} color={rest} label={String(index + 1)} delay={index * 0.35} />
        ))}
        {step >= 2 && (
          <>
            <Packet key={`g-${tick}`} from={['77%', '17%']} to={['77%', '38%']} color={gql} label="1" />
            {GQL_X.map((x, index) => (
              <Packet key={`gd-${tick}-${x}`} from={['77%', '55%']} to={[`${x + W / 2}%`, '78%']} color={PALETTE.blue} delay={1 + index * 0.1} />
            ))}
          </>
        )}
      </Stage>
      <Note k={step >= 2 ? 'GRAPHQL' : 'REST'} color={step >= 2 ? gql : rest}>
        {step >= 2
          ? 'Una consulta a una sola puerta: GraphQL resuelve juegos, equipos y jugadores del lado del servidor.'
          : 'El cliente conoce y llama a un endpoint por recurso: tres viajes para armar una pantalla.'}
      </Note>
    </ThemedSlide>
  );
}
