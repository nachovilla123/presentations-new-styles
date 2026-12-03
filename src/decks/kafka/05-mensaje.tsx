import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note } from './parts/ui';

export const meta: SlideMeta = { title: 'Anatomía de un mensaje', seccion: 'Estructura', steps: 5, transition: 'slide' };

const FIELDS = [
  { name: 'key', value: '"client-42"', color: C.partitions[0], text: 'Opcional. Decide la partición: misma key, misma partición, orden preservado para esa key.', repo: 'partitionKey en publish()' },
  { name: 'value', value: '{ "event": "page_view", "clientId": "…" }', color: C.partitions[1], text: 'El payload en bytes. Acá es JSON: se serializa al publicar y se parsea en el consumer.', repo: 'JSON.stringify(message) / JSON.parse(value.toString("utf8"))' },
  { name: 'headers', value: '{ x-client-id, x-workspace-id, x-batch-id }', color: C.partitions[2], text: 'Metadatos fuera del payload: se leen sin decodificar el value. Son una copia; el clientId del payload sigue siendo la fuente de verdad.', repo: 'buildClientHeaders / readClientHeaders' },
  { name: 'offset', value: '1042', color: C.partitions[3], text: 'Posición dentro de su partición. Lo asigna Kafka y siempre crece.', repo: 'base del token de dedup y del commit' },
  { name: 'timestamp', value: '2026-10-09T14:03:11Z', color: C.accent, text: 'Cuándo se produjo o se escribió el mensaje.', repo: '—' },
] as const;

export default function Mensaje() {
  const step = useStep();
  const active = step > 0 ? FIELDS[step - 1] : null;
  return (
    <ThemedSlide theme="isometric" kicker="Concepto 04" title="Anatomía de un mensaje" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '3vw', marginTop: '1.6vw', alignItems: 'start' }}>
        <div style={{ borderRadius: 12, border: `2px solid ${C.line}`, background: 'rgb(8 12 24 / 0.55)', padding: '1.2vw 1.4vw', fontFamily: C.mono, fontSize: '1.3vw', lineHeight: 2.1 }}>
          <div style={{ color: C.dim, fontSize: '1vw' }}>record · topic events.v1.raw.shared · partition 1</div>
          {FIELDS.map((field, index) => {
            const isActive = step === index + 1;
            return (
              <motion.div
                key={field.name}
                animate={{ opacity: step === 0 || isActive ? 1 : 0.35, x: isActive ? 10 : 0 }}
                transition={{ duration: 0.4 }}
                style={{ display: 'flex', gap: '1vw', borderLeft: `4px solid ${field.color}`, paddingLeft: '0.9vw', background: isActive ? 'rgb(255 255 255 / 0.08)' : 'transparent' }}
              >
                <span style={{ width: '7.5vw', flexShrink: 0, color: field.color, fontWeight: 700 }}>{field.name}</span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{field.value}</span>
              </motion.div>
            );
          })}
        </div>
        <div>
          {active ? (
            <motion.div key={active.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <div style={{ fontFamily: C.mono, fontWeight: 700, fontSize: '2.2vw', color: active.color }}>{active.name}</div>
              <p style={{ fontSize: '1.5vw', lineHeight: 1.45, margin: '0.6vw 0 1vw' }}>{active.text}</p>
              <div style={{ fontFamily: C.mono, fontSize: '1.05vw', color: C.dim }}>EN EL REPO ▸ <span style={{ color: '#fff' }}>{active.repo}</span></div>
            </motion.div>
          ) : (
            <p style={{ fontSize: '1.5vw', color: C.dim }}>Cinco partes. Avanzá para ver qué hace cada una.</p>
          )}
        </div>
      </div>
      {step === 3 && <Note k="IDEA CLAVE" color={C.partitions[2]}>El header es una copia barata para rutear o filtrar sin parsear el payload.</Note>}
    </ThemedSlide>
  );
}
