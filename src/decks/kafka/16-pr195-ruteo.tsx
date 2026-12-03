import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, Stage, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'PR #195 · ruteo del publisher', seccion: 'Los PRs', steps: 3, transition: 'slide' };

const TOPIC_ROWS = [
  { name: 'events.v1.raw.shared', y: '0vh', dedicated: false },
  { name: 'events.v1.raw.acme', y: '8vh', dedicated: true },
  { name: 'events.v1.dlq.shared', y: '16vh', dedicated: false },
  { name: 'events.v1.dlq.acme', y: '24vh', dedicated: true },
] as const;
const ROW_CENTER = ['3vh', '11vh', '19vh', '27vh'];

const STATE = [
  { configured: false, rawExists: false, dlqExists: false, note: ['SIN CONFIG', 'KAFKA_DEDICATED_TOPIC_CLIENTS vacía: todo va a .shared. Idéntico al comportamiento de hoy.'] },
  { configured: true, rawExists: false, dlqExists: false, note: ['FALLBACK', 'acme está en la lista, pero sus topics no existen: se publica en .shared. Publicar nunca depende de una llamada a admin.'] },
  { configured: true, rawExists: true, dlqExists: false, note: ['POR TOPIC', 'La decisión es por topic, no todo o nada: raw ya va a .acme y dlq sigue en shared. Además lleva el header x-client-id.'] },
  { configured: true, rawExists: true, dlqExists: true, note: ['COMPLETO', 'Los 5 topics existen: todo el tráfico de acme va a sus topics dedicados.'] },
] as const;

export default function Ruteo() {
  const step = useStep();
  const tick = useTick(900, step);
  const state = STATE[step];
  const isRaw = tick % 2 === 0;
  const target = isRaw ? (state.rawExists ? 1 : 0) : state.dlqExists ? 3 : 2;

  return (
    <ThemedSlide theme="isometric" kicker="PR #195 · pro-265" title="¿A qué topic va este mensaje?" align="start">
      <Stage height="34vh">
        <Box label="events-publisher" sub={state.configured ? 'acme ∈ lista dedicada' : 'lista dedicada: []'} color={C.partitions[1]} x="0" y="9vh" w="24vw">
          <div style={{ fontFamily: C.mono, fontSize: '0.95vw', marginTop: '0.4vw', color: C.dim }}>resolvePublishTopic()</div>
        </Box>
        {TOPIC_ROWS.map((row, index) => {
          const exists = !row.dedicated || (index === 1 ? state.rawExists : state.dlqExists);
          const configuredButMissing = row.dedicated && !exists;
          return (
            <Box key={row.name} label={row.name} sub={configuredButMissing ? (state.configured ? 'no existe todavía' : 'sin configurar') : undefined} color={row.dedicated ? C.partitions[1] : C.partitions[0]} x="46vw" y={row.y} w="38vw" h="6.5vh" isDim={!exists} style={{ padding: '0.4vw 0.8vw' }} />
          );
        })}
        <Packet key={tick} from={['24vw', '14vh']} to={['46vw', ROW_CENTER[target]]} color={isRaw ? C.partitions[1] : C.accent} label={isRaw ? 'raw' : 'dlq'} duration={0.8} />
      </Stage>
      <Note k={state.note[0]} color={step === 0 ? C.accent : C.ok}>{state.note[1]}</Note>
    </ThemedSlide>
  );
}
