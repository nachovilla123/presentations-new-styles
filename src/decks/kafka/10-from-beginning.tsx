import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Log, Note, Stage, useTick, type LogCell, type LogPointer } from './parts/ui';

export const meta: SlideMeta = { title: 'fromBeginning', seccion: 'Consumers', steps: 3, transition: 'slide' };

const EXISTING = 8;
const SLOTS = 14;

export default function FromBeginning() {
  const step = useStep();
  const tick = useTick(750, step);
  // New messages keep arriving while the demo runs.
  const total = Math.min(EXISTING + Math.floor(tick / 2), SLOTS);
  const cells: LogCell[] = Array.from({ length: total }, (_, index) => ({ id: index, label: String(index), color: C.partitions[0], isFaded: false, isGlowing: index === total - 1 && index >= EXISTING }));

  let pointer: LogPointer | null = null;
  if (step === 1) pointer = { at: Math.min(tick, total - 1), label: 'fromBeginning: true', color: C.ok };
  if (step === 2) pointer = { at: Math.min(EXISTING + Math.floor(tick / 2), total - 1), label: 'fromBeginning: false', color: C.partitions[1] };
  if (step === 3) pointer = { at: Math.min(5 + Math.floor(tick / 2), total - 1), label: 'retoma del commit (5)', color: C.accent };

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 07 · PR #200" title="¿Desde dónde empieza un group nuevo?" align="start">
      <Stage height="30vh">
        <div style={{ position: 'absolute', left: 0, top: '1vw' }}>
          <Log cells={cells} slots={SLOTS} pointers={pointer ? [pointer] : []} title="partition 0 · ya hay 8 mensajes cuando aparece G.acme" />
        </div>
        <Box label="G.acme" sub={step === 3 ? 'offset commiteado: 5' : 'sin offset commiteado'} color={step === 3 ? C.accent : C.partitions[1]} x="0" y="20vh" w="20vw" />
      </Stage>
      {step === 0 && <Note k="SIN OFFSET">Un group nuevo no tiene commit. Kafka necesita saber dónde arrancar: eso decide fromBeginning.</Note>}
      {step === 1 && <Note k="TRUE" color={C.ok}>Lee desde el primer mensaje. Los dedicados lo usan para no perder lo que el publisher escribió antes de suscribirse.</Note>}
      {step === 2 && <Note k="FALSE" color={C.partitions[1]}>Solo los mensajes nuevos: lo anterior no se lee. Es lo que usa el consumer shared.</Note>}
      {step === 3 && <Note k="¿QUIÉN GANA?" color={C.accent}>Si el group YA tiene offset commiteado, gana el offset y fromBeginning se ignora.</Note>}
    </ThemedSlide>
  );
}
