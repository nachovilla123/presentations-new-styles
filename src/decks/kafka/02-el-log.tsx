import { useStep, Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Log, Note, Stage, useTick, type LogCell, type LogPointer } from './parts/ui';

export const meta: SlideMeta = { title: 'Kafka es un log', seccion: 'Idea central', steps: 3, transition: 'slide' };

const VISIBLE = 14;

export default function ElLog() {
  const step = useStep();
  const tick = useTick(900);
  const total = 4 + tick; // messages ever appended
  const firstKept = step >= 3 ? Math.max(0, total - 9) : 0; // retention drops the oldest
  const shown = Math.min(total, VISIBLE + firstKept) - firstKept;
  const cells: LogCell[] = Array.from({ length: shown }, (_, index) => {
    const offset = firstKept + index;
    return { id: offset, label: String(offset), color: C.partitions[0], isGlowing: offset === total - 1 };
  });
  const pointers: LogPointer[] = [];
  if (step >= 1) pointers.push({ at: Math.max(0, Math.floor(total * 0.7) - firstKept), label: 'Group A', color: C.ok });
  if (step >= 2) pointers.push({ at: Math.max(0, Math.floor(total * 0.35) - firstKept), label: 'Group B', color: C.accent });

  return (
    <ThemedSlide theme="isometric" kicker="La idea central" title="Un log distribuido de solo agregar" align="start">
      <Stage height="30vh">
        <div style={{ position: 'absolute', left: 0, top: '3vw' }}>
          <Log cells={cells} firstOffset={firstKept} pointers={pointers} slots={VISIBLE} title="partition 0 · cada mensaje tiene su offset" />
        </div>
        <div style={{ position: 'absolute', right: 0, top: 0, fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>producer → append ▸</div>
      </Stage>
      <Step at={1} effect="rise"><Note k="LEER NO BORRA" color={C.ok}>El Group A avanza su puntero pero los mensajes siguen ahí.</Note></Step>
      <Step at={2} effect="rise"><Note k="PUNTEROS PROPIOS" color={C.accent}>Cada consumer group lleva su propio offset: A y B leen a su ritmo, sin molestarse.</Note></Step>
      <Step at={3} effect="rise"><Note k="RETENCIÓN" color={C.bad}>Lo único que borra es la retención (tiempo o tamaño): los más viejos se van, estén leídos o no.</Note></Step>
    </ThemedSlide>
  );
}
