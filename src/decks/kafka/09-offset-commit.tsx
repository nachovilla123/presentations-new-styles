import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Log, Note, Packet, Stage, useTick, type LogCell, type LogPointer } from './parts/ui';

export const meta: SlideMeta = { title: 'Offset y commit', seccion: 'Consumers', steps: 3, transition: 'slide' };

const TOTAL = 10;
const CELLS: LogCell[] = Array.from({ length: TOTAL }, (_, index) => ({ id: index, label: String(index), color: C.partitions[0] }));
const CONSUMER: [string, string] = ['14vw', '22vh'];
const WAREHOUSE: [string, string] = ['44vw', '22vh'];
const OFFSETS: [string, string] = ['78vw', '22vh'];

export default function OffsetCommit() {
  const step = useStep();
  const tick = useTick(900, step);
  // Normal cycle: read, write to the warehouse, commit. With step 3 a crash + restart is added.
  const cycleLength = step >= 3 ? 7 : 4;
  const message = Math.floor(tick / cycleLength) % 6;
  const phase = tick % cycleLength;
  const isDead = step >= 3 && (phase === 4 || phase === 5);
  const committed = phase >= 3 ? message + 1 : message;
  const readAt = phase === 6 && step >= 3 ? message + 1 : message;
  const pointers: LogPointer[] = [{ at: Math.min(readAt, TOTAL - 1), label: 'leyendo', color: C.ok }, { at: Math.min(committed, TOTAL - 1), label: 'commit', color: C.accent }];

  const phaseText = ['1 · lee el mensaje', '2 · lo procesa y escribe al warehouse', '3 · commit manual: offset + 1', '4 · listo, sigue con el próximo', '💥 el consumer cae', '⟳ reinicia y pregunta su último commit', '▶ retoma desde el commit'][phase];

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 07" title="Offset commiteado: «ya procesé hasta acá»" align="start">
      <Stage height="39vh">
        <div style={{ position: 'absolute', left: 0, top: 0 }}>
          <Log cells={CELLS} pointers={pointers} slots={TOTAL} title="partition 0" />
        </div>
        <Box label="Consumer" sub={isDead ? 'caído ✕' : 'eachMessage'} x="0" y="19vh" w="14vw" isDead={isDead} />
        <Box label="Warehouse" sub={`${message + (phase >= 2 ? 1 : 0)} filas`} color={C.partitions[2]} x="36vw" y="19vh" w="14vw" />
        <Box label="__consumer_offsets" sub={`ww-group → ${committed}`} color={C.accent} x="70vw" y="19vh" w="22vw" />
        {phase === 0 && <Packet key={tick} from={['3vw', '8vh']} to={CONSUMER} label={String(message)} />}
        {phase === 1 && <Packet key={tick} from={['14vw', '23vh']} to={WAREHOUSE} color={C.partitions[2]} label={String(message)} />}
        {phase === 2 && <Packet key={tick} from={['14vw', '27vh']} to={OFFSETS} color={C.accent} label={String(message + 1)} duration={1} />}
        {phase === 5 && step >= 3 && <Packet key={tick} from={OFFSETS} to={CONSUMER} color={C.accent} label={String(committed)} duration={1} />}
      </Stage>
      <div style={{ fontFamily: C.mono, fontSize: '1.2vw', color: C.accent, marginTop: '0.4vw', minHeight: '1.6vw' }}>{phaseText}</div>
      {step === 0 && <Note k="OFFSET">El group le dice a Kafka hasta dónde procesó. Al reiniciar, retoma desde ahí.</Note>}
      {step === 1 && <Note k="+ 1" color={C.ok}>Se commitea el offset SIGUIENTE al último procesado: String(Number(entry.offset) + 1).</Note>}
      {step === 2 && <Note k="MANUAL" color={C.partitions[1]}>autoCommit commitea cada tanto sin mirar si procesaste (puede perder mensajes). ww usa autoCommit: false y commitea después de escribir.</Note>}
      {step === 3 && <Note k="REINICIO" color={C.accent}>Al volver, el consumer pregunta su offset commiteado y retoma de ahí. No relee todo ni se salta nada.</Note>}
    </ThemedSlide>
  );
}
