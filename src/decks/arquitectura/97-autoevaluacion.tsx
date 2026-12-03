import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Autoevaluación',
  seccion: 'Cierre',
  transition: 'zoom',
  notes: 'Diez preguntas que recorren toda la clase: documentación (4+1, C4), Clean y Hexagonal, APIs, colas, base de datos compartida y Kafka. Clic en cada tarjeta para ver la respuesta.',
};

const QUESTIONS = [
  { q: 'En el modelo 4+1, ¿qué es el «+1» y para qué sirve?', a: 'La vista de escenarios (casos de uso): une y relaciona las otras 4 vistas y da trazabilidad.' },
  { q: '¿Cuáles son los 4 niveles del modelo C4?', a: 'Contexto, Contenedores, Componentes y Código: el mismo sistema con distintos niveles de detalle.' },
  { q: '¿Cuál es la regla principal de Clean Architecture?', a: 'Las dependencias solo apuntan hacia adentro: las capas internas (negocio) no conocen a las externas.' },
  { q: 'En Hexagonal, ¿qué es un puerto y qué es un adaptador?', a: 'Puerto: interfaz pública (contrato). Adaptador: especialización de un puerto para un contexto concreto.' },
  { q: 'REST vs SOAP: ¿cuál usa WSDL y cuál suele ser stateless?', a: 'SOAP describe el servicio con WSDL (XML). REST es stateless, con JSON/XML sobre HTTP.' },
  { q: '¿Qué tienen en común gRPC y GraphQL, y en qué difieren?', a: 'Ambos usan un esquema/contrato. gRPC: Protobuf binario sobre HTTP/2. GraphQL: el cliente pide exactamente los datos que necesita.' },
  { q: 'En una cola de mensajes, ¿cuántos consumidores procesan cada mensaje?', a: 'Uno solo: el mensaje queda en la cola hasta que un consumidor lo procesa y se elimina.' },
  { q: 'Base de datos compartida: una ventaja y un problema.', a: 'Ventaja: simple y multi-stack. Problema: acoplamiento al modelo (un cambio de esquema rompe a otros), performance, seguridad.' },
  { q: 'En Kafka, ¿cómo se garantiza el orden de los mensajes de un mismo camión?', a: 'Usando su id como clave: hash(clave) % particiones lo manda siempre a la misma partición, que tiene orden estricto.' },
  { q: '¿Qué significa acks=all y cuál es su costo?', a: 'El productor espera que líder y seguidoras confirmen: no se pierde lo confirmado, a cambio de más latencia.' },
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
    <ThemedSlide theme={THEME} kicker={`Autoevaluación · ${revealed.size}/${QUESTIONS.length} respondidas`} title="Contestá antes de mirar" align="start">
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
