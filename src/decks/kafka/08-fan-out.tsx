import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Log, Note, Stage, useTick, type LogCell, type LogPointer } from './parts/ui';

export const meta: SlideMeta = { title: 'Groups independientes', seccion: 'Consumers', steps: 2, transition: 'slide' };

const SLOTS = 14;

export default function FanOut() {
  const step = useStep();
  const tick = useTick(800);
  const total = 3 + (tick % 12);
  const sharedAt = total - 1; // the fast group is almost at the end
  const dedicatedAt = Math.floor(total / 2);

  const cells: LogCell[] = Array.from({ length: total }, (_, index) => ({ id: index, label: String(index), color: C.partitions[0], isGlowing: index === total - 1 }));
  const pointers: LogPointer[] = [{ at: sharedAt, label: 'G (shared)', color: C.ok }];
  if (step >= 1) pointers.push({ at: dedicatedAt, label: 'G.acme (dedicado)', color: C.partitions[1] });

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 06 · PR #200" title="Cada group tiene su propio ritmo" align="start">
      <Stage height="27vh">
        <div style={{ position: 'absolute', left: 0, top: '1vw' }}>
          <Log cells={cells} slots={SLOTS} pointers={pointers} title="la misma partición, leída por dos groups" />
        </div>
      </Stage>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5vw' }}>
        <Box label="Group G (shared)" sub={`offset ${sharedAt} · lag ${total - 1 - sharedAt}`} color={C.ok} w="100%" />
        <Step at={1} effect="pop">
          <Box label="Group G.acme (dedicado)" sub={`offset ${dedicatedAt} · lag ${total - 1 - dedicatedAt}`} color={C.partitions[1]} w="100%" />
        </Step>
      </div>
      {step < 2 ? (
        <Note k="FAN-OUT">{step === 0 ? 'Cada group recibe TODOS los mensajes y lleva sus propios offsets.' : 'El lag es la distancia entre el último offset y el commiteado. G.acme va más atrás, y no frena a G.'}</Note>
      ) : (
        <Note k="PR #200" color={C.partitions[1]}>Shared usa el group G; cada cliente dedicado, G.&lt;clientId&gt;. Un cliente lento no atrasa a los demás.</Note>
      )}
    </ThemedSlide>
  );
}
