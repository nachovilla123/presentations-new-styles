import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Garantías de entrega', seccion: 'Garantías', steps: 3, transition: 'slide' };

interface Beat { text: string; rows: string[]; isCommitted: boolean; tone?: 'bad' | 'ok' }

const SCRIPTS: Record<1 | 2 | 3, { name: string; beats: Beat[] }> = {
  1: {
    name: 'At-most-once · commit antes de procesar',
    beats: [
      { text: 'lee m5 (offset 5)', rows: [], isCommitted: false },
      { text: 'commit offset 6', rows: [], isCommitted: true },
      { text: '💥 crash antes de escribir', rows: [], isCommitted: true, tone: 'bad' },
      { text: '⟳ reinicia: sigue en el offset 6', rows: [], isCommitted: true },
      { text: 'm5 se perdió para siempre', rows: [], isCommitted: true, tone: 'bad' },
    ],
  },
  2: {
    name: 'At-least-once · procesar y después commitear',
    beats: [
      { text: 'lee m5 (offset 5)', rows: [], isCommitted: false },
      { text: 'escribe m5 al warehouse', rows: ['m5'], isCommitted: false },
      { text: '💥 crash antes de commitear', rows: ['m5'], isCommitted: false, tone: 'bad' },
      { text: '⟳ reinicia: relee m5 (offset 5)', rows: ['m5'], isCommitted: false },
      { text: 'escribe m5 otra vez', rows: ['m5', 'm5 (duplicado)'], isCommitted: false, tone: 'bad' },
      { text: 'commit offset 6', rows: ['m5', 'm5 (duplicado)'], isCommitted: true },
    ],
  },
  3: {
    name: 'At-least-once + dedup token = sin duplicados',
    beats: [
      { text: 'lee m5 (offset 5)', rows: [], isCommitted: false },
      { text: 'escribe m5 · token hash(topic:partition:offset)', rows: ['m5'], isCommitted: false },
      { text: '💥 crash antes de commitear', rows: ['m5'], isCommitted: false, tone: 'bad' },
      { text: '⟳ reinicia: relee m5 (offset 5)', rows: ['m5'], isCommitted: false },
      { text: 'mismo token → el warehouse descarta la inserción', rows: ['m5'], isCommitted: false, tone: 'ok' },
      { text: 'commit offset 6', rows: ['m5'], isCommitted: true },
    ],
  },
};

const NOTES = {
  0: ['TRES SEMÁNTICAS', 'Depende de cuándo commiteás respecto de procesar. Elegí cada una con avanzar.'],
  1: ['PIERDE', 'Se pueden perder mensajes: el commit ya dijo «procesado» y nunca se escribió.'],
  2: ['DUPLICA', 'Se pueden duplicar mensajes: ww es at-least-once, escribe y recién después commitea.'],
  3: ['IDEMPOTENTE', 'El token es determinístico: el mismo lote da el mismo token. Importa en identity, que no tolera duplicados.'],
} as const;

export default function Garantias() {
  const step = useStep();
  const tick = useTick(1100, step);
  const script = step > 0 ? SCRIPTS[step as 1 | 2 | 3] : null;
  const beatIndex = script ? Math.min(tick, script.beats.length + 1) % (script.beats.length + 2) : 0;
  const beat = script ? script.beats[Math.min(beatIndex, script.beats.length - 1)] : null;
  const [noteKey, noteText] = NOTES[step as 0 | 1 | 2 | 3];

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 08" title="At-most, at-least y exactly-once" align="start">
      {script && beat ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2.5vw', marginTop: '1.4vw' }}>
          <div>
            <div style={{ fontFamily: C.mono, fontSize: '1.15vw', color: C.accent, marginBottom: '0.8vw' }}>{script.name}</div>
            {script.beats.map((entry, index) => (
              <motion.div
                key={entry.text}
                animate={{ opacity: index === beatIndex ? 1 : index < beatIndex ? 0.45 : 0.18, x: index === beatIndex ? 8 : 0 }}
                style={{ padding: '0.45vw 0.9vw', marginBottom: '0.4vw', borderLeft: `4px solid ${entry.tone === 'bad' ? C.bad : entry.tone === 'ok' ? C.ok : C.line}`, fontFamily: C.mono, fontSize: '1.2vw' }}
              >
                {index + 1}. {entry.text}
              </motion.div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>WAREHOUSE</div>
            <div style={{ minHeight: '7.5vw', border: `2px solid ${C.partitions[2]}`, borderRadius: 10, padding: '0.6vw', marginTop: '0.4vw' }}>
              {beat.rows.map((row) => (
                <motion.div key={row} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ fontFamily: C.mono, fontSize: '1.15vw', padding: '0.25vw 0.6vw', marginBottom: '0.3vw', borderRadius: 5, background: row.includes('duplicado') ? C.bad : C.partitions[2], color: '#0f1626' }}>{row}</motion.div>
              ))}
            </div>
            <div style={{ fontFamily: C.mono, fontSize: '1.1vw', marginTop: '1vw', color: beat.isCommitted ? C.accent : C.dim }}>commit en Kafka: {beat.isCommitted ? 'offset 6 ✓' : 'offset 5 (aún sin commit)'}</div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5vw', marginTop: '1.6vw' }}>
          {[['At-most-once', 'commit → procesar', 'se pueden perder'], ['At-least-once', 'procesar → commit', 'se pueden duplicar'], ['Exactly-once', 'transacciones o at-least-once + destino idempotente', 'complejidad']].map(([name, how, risk]) => (
            <div key={name} className="card" style={{ minHeight: '12vw' }}>
              <span className="c-title">{name}</span>
              <span className="c-body"><b>{how}</b></span>
              <span className="c-body">Riesgo: {risk}</span>
            </div>
          ))}
        </div>
      )}
      <Note k={noteKey} color={step === 1 ? C.bad : step === 3 ? C.ok : C.accent}>{noteText}</Note>
    </ThemedSlide>
  );
}
