import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, Stage, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Admin client', seccion: 'Operación', steps: 2, transition: 'slide' };

const TOPICS = ['events.v1.raw.shared', 'events.v1.validated.shared', 'events.v1.dlq.shared'];
const NEW_TOPICS = ['events.v1.raw.acme', 'events.v1.dlq.acme'];
const SERVICE_Y = ['2vh', '17vh'] as const;

export default function AdminClient() {
  const step = useStep();
  const tick = useTick(900, step);
  const cycle = tick % 10; // the poll happens at cycle 6 (stands for «every 5 minutes»)
  const isPolling = cycle === 6;
  const hasNoticed = step >= 2 && cycle >= 7;

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 13 · ambos PRs" title="Nadie crea topics: solo los descubren" align="start">
      <Stage height="33vh">
        <Box label="events-publisher" sub={hasNoticed ? 'ruta raw → .acme ✓' : 'listTopics() cada 5 min'} color={C.partitions[1]} x="0" y={SERVICE_Y[0]} w="24vw" />
        <Box label="warehouse-writer" sub={hasNoticed ? 'se suscribe a .acme ✓' : 'listTopics() cada 5 min'} color={C.partitions[2]} x="0" y={SERVICE_Y[1]} w="24vw" />
        <Box label="Cluster" sub="admin.listTopics()" color={C.partitions[0]} x="42vw" y="0" w="46vw" h="30vh">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5vw', marginTop: '0.8vw', fontFamily: C.mono, fontSize: '1.05vw' }}>
            {TOPICS.map((topic) => <div key={topic} style={{ padding: '0.3vw 0.7vw', border: `1px solid ${C.line}`, borderRadius: 6 }}>{topic}</div>)}
            {step >= 1 && NEW_TOPICS.map((topic) => <div key={topic} style={{ padding: '0.3vw 0.7vw', border: `2px solid ${C.accent}`, borderRadius: 6, color: C.accent }}>{topic} ◂ creado a mano</div>)}
          </div>
        </Box>
        {isPolling && (
          <>
            <Packet key={`p${tick}`} from={['24vw', '7vh']} to={['42vw', '12vh']} color={C.partitions[1]} label="?" />
            <Packet key={`w${tick}`} from={['24vw', '22vh']} to={['42vw', '17vh']} color={C.partitions[2]} label="?" />
          </>
        )}
      </Stage>
      {step === 0 && <Note k="SOLO LISTA">Ni el publisher ni ww crean topics. Cada 5 minutos llaman a listTopics() para saber cuáles existen.</Note>}
      {step === 1 && <Note k="TODAVÍA NO" color={C.accent}>Alguien crea los topics del cliente a mano (los 5 juntos, para no reiniciar el consumer varias veces). Los servicios aún no se enteraron.</Note>}
      {step === 2 && <Note k="DESCUBRIMIENTO" color={C.ok}>En el próximo poll (máx. 5 min) el publisher empieza a rutear y ww levanta el consumer. kafkajs solo se suscribe a topics que ya existen al hacer subscribe().</Note>}
    </ThemedSlide>
  );
}
