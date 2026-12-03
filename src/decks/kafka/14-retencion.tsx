import { AnimatePresence, motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Log, Note, Stage, useTick, type LogCell, type LogPointer } from './parts/ui';

export const meta: SlideMeta = { title: 'Retención y compactación', seccion: 'Garantías', steps: 2, transition: 'slide' };

const KEPT = 9; // messages the topic retains
const COMPACT_INPUT = ['A·1', 'B·1', 'A·2', 'C·1', 'B·2', 'A·3'];
const KEY_COLOR: Record<string, string> = { A: C.partitions[0], B: C.partitions[1], C: C.partitions[2] };

export default function Retencion() {
  const step = useStep();
  const tick = useTick(900);

  if (step === 2) return <Compactacion tick={tick} />;

  const total = 5 + tick;
  const firstKept = Math.max(0, total - KEPT);
  const cells: LogCell[] = Array.from({ length: total - firstKept }, (_, index) => ({ id: firstKept + index, label: String(firstKept + index), color: C.partitions[0], isGlowing: firstKept + index === total - 1 }));
  const slowAt = 2; // a group stuck at offset 2
  const isLost = firstKept > slowAt;
  const pointers: LogPointer[] = [{ at: Math.max(0, Math.floor(total * 0.8) - firstKept), label: 'group al día', color: C.ok }];
  if (step >= 1) pointers.push({ at: Math.max(0, slowAt - firstKept), label: isLost ? 'group atrasado: ¡offset borrado!' : 'group atrasado', color: isLost ? C.bad : C.accent });

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 11" title="Retención: Kafka borra por tiempo, no al leer" align="start">
      <Stage height="25vh">
        <div style={{ position: 'absolute', left: 0, top: '1vw' }}>
          <Log cells={cells} firstOffset={firstKept} slots={KEPT} pointers={pointers} cell={3.4} title="retención ≈ 7 días (ejemplo)" />
        </div>
      </Stage>
      {step === 0 && <Note k="RETENCIÓN">Pasado el límite (tiempo o tamaño), los mensajes más viejos se borran, los hayan leído o no.</Note>}
      {step === 1 && <Note k="RIESGO" color={C.bad}>Si un group tarda más que la retención en volver, los mensajes que no leyó ya no existen. Limita cuánto puede estar caído un consumer.</Note>}
    </ThemedSlide>
  );
}

function Compactacion({ tick }: { tick: number }) {
  const isCompacted = tick % 8 >= 3;
  const latest = new Map<string, string>();
  COMPACT_INPUT.forEach((entry) => latest.set(entry[0], entry));
  const kept = new Set(latest.values());
  const visible = COMPACT_INPUT.filter((entry) => !isCompacted || kept.has(entry));
  return (
    <ThemedSlide theme="isometric" kicker="Concepto 11" title="Compactación: solo el último valor por key" align="start">
      <Stage height="25vh">
        <div style={{ position: 'absolute', left: 0, top: '2vw', display: 'flex', gap: '0.8vw' }}>
          <AnimatePresence initial={false}>
            {visible.map((entry) => (
              <motion.div
                key={entry}
                layout
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.3, y: 30 }}
                transition={{ duration: 0.5 }}
                style={{ width: '7vw', height: '5vw', display: 'grid', placeItems: 'center', borderRadius: 8, background: KEY_COLOR[entry[0]], color: '#0f1626', fontFamily: C.mono, fontWeight: 700, fontSize: '1.5vw' }}
              >
                {entry.replace('·', ' = v')}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div style={{ position: 'absolute', left: 0, top: '10vw', fontFamily: C.mono, fontSize: '1.1vw', color: C.dim }}>{isCompacted ? 'después de compactar: 3 mensajes (el último de cada key)' : 'antes: 6 mensajes, varias versiones por key'}</div>
      </Stage>
      <Note k="COMPACTAR" color={C.ok}>En vez de borrar por tiempo, deja solo el valor más reciente de cada key. Sirve para guardar «el estado actual».</Note>
    </ThemedSlide>
  );
}
