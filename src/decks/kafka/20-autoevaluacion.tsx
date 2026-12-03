import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C } from './parts/ui';

export const meta: SlideMeta = { title: 'Autoevaluación', seccion: 'Práctica', transition: 'zoom' };

const QUESTIONS = [
  { q: '¿Qué pasa si el publisher rutea a un topic dedicado y ww no tiene ese cliente en su lista?', a: 'Los eventos quedan sin consumir y nada alerta. Las dos listas (publisher y ww) deben coincidir: se resuelve con proceso.' },
  { q: '¿Por qué cada cliente dedicado necesita su propio groupId?', a: 'Para tener su propio offset, ritmo y buffer. Si compartieran group, se repartirían particiones y un cliente lento atrasaría a los demás.' },
  { q: '¿Qué diferencia hay entre fromBeginning y un offset commiteado? ¿Cuál gana?', a: 'fromBeginning solo vale si el group NO tiene offset commiteado. Si ya hay offset, gana el offset y fromBeginning se ignora.' },
  { q: 'El write al warehouse sale bien y el commit falla. ¿Qué se relee y por qué no se duplican filas?', a: 'Se relee desde el último commit. No duplica porque el dedup token (topic:partition:offset) es el mismo y el warehouse descarta la inserción repetida.' },
  { q: '¿Por qué el orden entre el camino shared y el dedicado no está garantizado en el cutover?', a: 'Son topics, consumers y groups distintos: lo viejo sigue en .shared y lo nuevo va al dedicado. El orden solo existe dentro de una partición.' },
  { q: '¿Por qué ww necesita un listTopics() periódico y no alcanza con suscribirse una vez?', a: 'kafkajs solo se suscribe a topics que existen en el subscribe(), y los dedicados se crean con el servicio ya corriendo.' },
  { q: '¿Qué hace el FlushScheduler y qué pasaría con 50 clientes sin él?', a: 'Es un semáforo: limita las escrituras simultáneas al warehouse (4) con cola FIFO. Sin él, decenas de flushes pegarían a la vez.' },
  { q: '¿Por qué se atrapan todos los errores en eachMessage?', a: 'Si lanza error, kafkajs reintenta ese mensaje y la partición se traba. El registry loguea y traga el error para no bloquearla.' },
  { q: '¿Qué significa que el header x-client-id sea «una copia» y no la fuente de verdad?', a: 'Sirve para rutear o filtrar sin parsear el payload, pero el clientId del payload manda. Los mensajes viejos no traen header.' },
  { q: 'Si un consumer está caído más tiempo que la retención del topic, ¿qué se pierde?', a: 'Los mensajes que no alcanzó a leer: ya no existen en Kafka porque la retención los borró.' },
] as const;

export default function Autoevaluacion() {
  const [revealed, setRevealed] = useState<ReadonlySet<number>>(new Set());
  const toggle = (index: number) =>
    setRevealed((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index); else next.add(index);
      return next;
    });

  return (
    <ThemedSlide theme="isometric" kicker={`Práctica · ${revealed.size}/10 respondidas`} title="Contestá antes de mirar" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9vw', marginTop: '1.2vw' }}>
        {QUESTIONS.map((item, index) => {
          const isOpen = revealed.has(index);
          return (
            <button
              key={item.q}
              type="button"
              onClick={(event) => { toggle(index); event.currentTarget.blur(); }}
              style={{ textAlign: 'left', cursor: 'pointer', height: '8.4vh', minHeight: '5.2vw', padding: '0.5vw 0.9vw', borderRadius: 10, border: `2px solid ${isOpen ? C.ok : C.line}`, background: isOpen ? 'rgb(122 255 201 / 0.1)' : C.panel, color: '#fff', font: 'inherit', overflow: 'hidden', transition: 'border-color 0.3s, background 0.3s' }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={isOpen ? 'a' : 'q'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} style={{ fontSize: '0.98vw', lineHeight: 1.3 }}>
                  <span style={{ fontFamily: C.mono, fontWeight: 700, color: isOpen ? C.ok : C.accent, marginRight: '0.5vw' }}>{String(index + 1).padStart(2, '0')}{isOpen ? ' ✓' : ''}</span>
                  {isOpen ? item.a : item.q}
                </motion.div>
              </AnimatePresence>
            </button>
          );
        })}
      </div>
      <p style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, margin: '0.9vw 0 0' }}>clic en una tarjeta para ver la respuesta · otra vez para volver a la pregunta</p>
    </ThemedSlide>
  );
}
