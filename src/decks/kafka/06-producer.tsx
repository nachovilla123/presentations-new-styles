import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, Stage, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Producer: acks e idempotencia', seccion: 'Producer', steps: 4, transition: 'slide' };

const MODES = [
  { id: 'intro', name: 'acks', ackPhase: -1, latency: 0, safety: 0 },
  { id: '0', name: 'acks: 0', ackPhase: 0, latency: 12, safety: 8 },
  { id: '1', name: 'acks: 1', ackPhase: 2, latency: 40, safety: 45 },
  { id: 'all', name: 'acks: -1 (all)', ackPhase: 5, latency: 85, safety: 100 },
] as const;

const LEADER: [string, string] = ['41vw', '10vh'];
const PRODUCER: [string, string] = ['12vw', '10vh'];
const F1: [string, string] = ['72vw', '4vh'];
const F2: [string, string] = ['72vw', '16vh'];

const IDEMPOTENT_LOG = ['envía #7', 'líder escribe #7', 'el ack se pierde ✕', 'reintento de #7', 'líder: #7 ya visto → descartado', 'ack OK · 1 sola copia'];

export default function Producer() {
  const step = useStep();
  const tick = useTick(800, step);
  const phase = tick % 8;

  if (step === 4) {
    const line = Math.min(phase, IDEMPOTENT_LOG.length - 1);
    return (
      <ThemedSlide theme="isometric" kicker="Concepto 05" title="idempotent: true" align="start">
        <Stage height="31vh">
          <Box label="Producer" sub="idempotent: true" x="0" y="8vh" w="14vw" />
          <Box label="Leader" sub="log de P0" x="43vw" y="8vh" w="14vw">
            <div style={{ fontFamily: C.mono, fontSize: '1.2vw', marginTop: '0.6vw', color: C.ok }}>[ #7 ]{line >= 4 ? '' : ''}</div>
          </Box>
          {phase === 0 && <Packet key={tick} from={['14vw', '14vh']} to={['43vw', '14vh']} label="#7" />}
          {phase === 2 && <Packet key={tick} from={['43vw', '14vh']} to={['28vw', '14vh']} color={C.bad} label="✕" duration={0.6} />}
          {phase === 3 && <Packet key={tick} from={['14vw', '14vh']} to={['43vw', '14vh']} label="#7" color={C.accent} />}
          {phase === 5 && <Packet key={tick} from={['43vw', '14vh']} to={['14vw', '14vh']} color={C.ok} label="ok" />}
          <div style={{ position: 'absolute', right: 0, top: '8vh', width: '30vw', fontFamily: C.mono, fontSize: '1.2vw' }}>
            {IDEMPOTENT_LOG.map((entry, index) => (
              <div key={entry} style={{ opacity: index === line ? 1 : index < line ? 0.4 : 0.15, color: index === line ? C.accent : '#fff', padding: '0.15vw 0' }}>{index + 1}. {entry}</div>
            ))}
          </div>
        </Stage>
        <Note k="IDEMPOTENT" color={C.ok}>Kafka descarta los duplicados causados por reintentos del producer (dentro de la misma sesión).</Note>
      </ThemedSlide>
    );
  }

  const mode = MODES[step];
  const isAcked = mode.ackPhase >= 0 && phase >= mode.ackPhase;
  const leaderWritten = phase >= 1;
  const followersWritten = phase >= 4;
  return (
    <ThemedSlide theme="isometric" kicker="Concepto 05" title={step === 0 ? 'Producer: cuántas confirmaciones espera' : `Producer con ${mode.name}`} align="start">
      <Stage height="31vh">
        <Box label="Producer" sub={isAcked ? '✓ confirmado' : step === 0 ? 'publica' : 'esperando…'} color={isAcked ? C.ok : C.accent} x="0" y="9vh" w="14vw" />
        <Box label="Leader" sub={leaderWritten ? 'escrito ✓' : 'P0'} color={C.partitions[0]} x="41vw" y="9vh" w="14vw" />
        <Box label="Follower 1" sub={followersWritten ? 'copia ✓' : 'ISR'} color={C.partitions[2]} x="72vw" y="2vh" w="14vw" isDim={!followersWritten} />
        <Box label="Follower 2" sub={followersWritten ? 'copia ✓' : 'ISR'} color={C.partitions[2]} x="72vw" y="15vh" w="14vw" isDim={!followersWritten} />
        {phase === 0 && <Packet key={tick} from={PRODUCER} to={LEADER} label="m" />}
        {phase === 3 && (
          <>
            <Packet key={`a${tick}`} from={LEADER} to={F1} color={C.partitions[2]} />
            <Packet key={`b${tick}`} from={LEADER} to={F2} color={C.partitions[2]} />
          </>
        )}
        {step > 0 && phase === mode.ackPhase && <Packet key={`ack${tick}`} from={LEADER} to={PRODUCER} color={C.ok} label="ok" />}
        {step > 0 && (
          <div style={{ position: 'absolute', left: 0, bottom: 0, width: '55%', fontFamily: C.mono, fontSize: '1vw' }}>
            {[['latencia', mode.latency, C.accent], ['durabilidad', mode.safety, C.ok]].map(([label, value, color]) => (
              <div key={label as string} style={{ display: 'flex', alignItems: 'center', gap: '1vw', marginTop: '0.4vw' }}>
                <span style={{ width: '8vw' }}>{label}</span>
                <div style={{ flex: 1, height: '0.8vw', background: C.panel, borderRadius: 4 }}>
                  <div style={{ width: `${value}%`, height: '100%', background: color as string, borderRadius: 4, transition: 'width 0.6s' }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </Stage>
      {step === 0 && <Note k="CONFIG">acks, idempotent, retries y un partitioner (hash de la key o round-robin). Mirá qué cambia con acks.</Note>}
      {step === 1 && <Note k="acks: 0" color={C.bad}>No espera nada. Más rápido, pero si el broker falla el mensaje se pierde sin enterarse.</Note>}
      {step === 2 && <Note k="acks: 1" color={C.accent}>Espera al líder. Si el líder cae antes de replicar, el mensaje confirmado se pierde.</Note>}
      {step === 3 && <Note k="acks: -1" color={C.ok}>Espera al ISR completo. Más latencia, pero sin pérdida. Es la config «no perder datos» del repo.</Note>}
    </ThemedSlide>
  );
}
