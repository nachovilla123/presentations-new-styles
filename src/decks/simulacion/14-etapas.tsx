import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Etapas de un proceso de simulación', seccion: 'Fundamentos', steps: 5, transition: 'slide' };

const STAGES = [
  { name: 'Formulación del problema', body: 'Hipótesis, efectos a estimar y objetivos.', color: '#4cc9f0' },
  { name: 'Recolección de datos', body: 'Datos reales, expresados como fdp. El modelo vale lo que valen sus datos.', color: '#c77dff' },
  { name: 'Formulación del modelo', body: 'De la descripción verbal al modelo matemático, al diagrama y al programa.', color: '#ffd166' },
  { name: 'Decisiones sobre el modelo', body: 'Validarlo contra la realidad y ajustarlo hasta que sea representativo.', color: '#ff9f43' },
  { name: 'Decisiones sobre la realidad', body: 'Interpretar los resultados y actuar sobre el sistema real.', color: '#7affc9' },
] as const;

export default function Etapas() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Etapas de un proceso de simulación" title="Del problema a la decisión" align="start">
      <div style={{ position: 'relative', marginTop: '2.4vw' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '2.2vw', height: 4, background: C.line, borderRadius: 2 }} />
        <motion.div animate={{ width: `${(Math.max(step - 1, 0) / 4) * 100}%` }} transition={{ duration: 0.7 }} style={{ position: 'absolute', left: 0, top: '2.2vw', height: 4, background: C.accent, borderRadius: 2 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1vw' }}>
          {STAGES.map((stage, index) => {
            const isOn = step > index;
            return (
              <div key={stage.name} style={{ display: 'flex', flexDirection: 'column', alignItems: index === 0 ? 'flex-start' : index === 4 ? 'flex-end' : 'center' }}>
                <motion.div
                  animate={{ scale: step === index + 1 ? 1.25 : 1, background: isOn ? stage.color : '#1b1442' }}
                  style={{ width: '4.4vw', height: '4.4vw', borderRadius: '50%', border: `3px solid ${stage.color}`, display: 'grid', placeItems: 'center', fontFamily: C.mono, fontWeight: 700, fontSize: '1.6vw', color: isOn ? '#0f1626' : stage.color, position: 'relative', zIndex: 1 }}
                >
                  {index + 1}
                </motion.div>
                <motion.div animate={{ opacity: isOn ? 1 : 0.2, y: isOn ? 0 : 12 }} style={{ marginTop: '1vw', textAlign: index === 0 ? 'left' : index === 4 ? 'right' : 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.3vw', color: stage.color }}>{stage.name}</div>
                  <div style={{ fontSize: '1.05vw', color: C.dim, marginTop: '0.4vw', lineHeight: 1.35 }}>{stage.body}</div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ marginTop: '2.6vw' }}>
        <Note k="DISEÑO DEL EXPERIMENTO" color={C.accent}>
          Cómo combinamos las variables de control para obtener distintos resultados. Ejemplo COVID: los contagios son una fdp (dato); el % de vacunados es control.
        </Note>
      </div>
    </ThemedSlide>
  );
}
