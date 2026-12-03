import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Qué es simular', seccion: 'Fundamentos', steps: 4, transition: 'slide' };

const NODES = [
  { label: 'Sistema real', sub: 'la peluquería, el banco de sangre…', color: '#4cc9f0' },
  { label: 'Modelo', sub: 'representativo de la realidad', color: '#c77dff' },
  { label: 'Experimentos', sub: 'en condiciones hipotéticas', color: '#ffd166' },
  { label: 'Decisión', sub: 'vuelve a actuar sobre la realidad', color: '#7affc9' },
] as const;

const NOTES = [
  ['DEFINICIÓN', 'Técnica para construir modelos de un sistema real y operarlos (experimentar) en hipotéticas condiciones exteriores.'],
  ['MODELO', 'No tocamos la realidad: armamos algo que se comporte como ella. Es computacional y los resultados se pueden graficar.'],
  ['EXPERIMENTAR', 'Probamos escenarios: ¿y si pongo 3 cajas? ¿y si vacuno al 40%? Cada escenario es una corrida.'],
  ['OBJETIVO', 'Predecir el comportamiento del sistema real y obtener información para tomar decisiones.'],
  ['EL CICLO', 'La decisión impacta en la realidad, y la realidad cambiada vuelve a alimentar el modelo.'],
] as const;

export default function QueEs() {
  const step = useStep();
  const tick = useTick(700);
  const active = step >= 4 ? tick % 4 : step;
  const [key, text] = NOTES[step];

  return (
    <ThemedSlide theme={THEME} kicker="La idea" title="Simular es experimentar con un modelo" align="start">
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2.4vw', marginTop: '3vw' }}>
        {NODES.map((node, index) => {
          const isOn = index <= step;
          const isActive = index === active;
          return (
            <motion.div
              key={node.label}
              animate={{ opacity: isOn ? 1 : 0.15, y: isActive ? -10 : 0, boxShadow: isActive ? `0 0 2vw ${node.color}` : '0 0 0 transparent' }}
              transition={{ duration: 0.4 }}
              style={{ position: 'relative', border: `2px solid ${node.color}`, borderRadius: 16, padding: '1.4vw 1.1vw', background: C.panel, minHeight: '9vw' }}
            >
              <div style={{ fontFamily: C.mono, color: node.color, fontSize: '0.95vw' }}>0{index + 1}</div>
              <div style={{ fontWeight: 800, fontSize: '1.9vw', marginTop: '0.3vw' }}>{node.label}</div>
              <div style={{ color: C.dim, fontSize: '1.05vw', marginTop: '0.4vw' }}>{node.sub}</div>
              {index < 3 && (
                <motion.div animate={{ opacity: index < step ? 1 : 0 }} style={{ position: 'absolute', right: '-2.1vw', top: '42%', fontSize: '1.8vw', color: C.accent }}>→</motion.div>
              )}
            </motion.div>
          );
        })}
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{ position: 'absolute', left: '12%', right: '12%', width: '76%', bottom: '-3.4vw', height: '2.6vw', overflow: 'visible' }}>
          <motion.path d="M 100 0 Q 100 10 50 10 Q 0 10 0 0" fill="none" stroke="#7affc9" strokeWidth={0.4} initial={{ pathLength: 0 }} animate={{ pathLength: step >= 4 ? 1 : 0 }} transition={{ duration: 1.2 }} />
        </svg>
      </div>
      <div style={{ marginTop: '4vw' }}>
        <Note k={key} color={NODES[Math.min(step, 3)].color}>{text}</Note>
      </div>
    </ThemedSlide>
  );
}
