import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C4_COLORS, Diagram } from './parts/doc';
import { C4_LEVELS } from './parts/doc-banking';
import { C, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Modelo C4: los cuatro niveles',
  seccion: 'Documentar una arquitectura',
  steps: 3,
  transition: 'slide',
  notes: 'Ejemplo de c4model.com: Internet Banking System. Cada paso hace zoom sobre una caja del nivel anterior (también se puede hacer clic en los niveles). Nivel 1, Contexto: imagen genérica del sistema y sus interacciones con el exterior; sistemas externos; nuestro sistema es una "caja negra"; identifica a los usuarios finales. Nivel 2, Contenedores: cualquier entidad que ejecuta código o almacena datos (aplicaciones web, servicios web, aplicaciones de escritorio, bases de datos, sistema de ficheros). Nivel 3, Componentes: detalla un contenedor manteniendo el contexto; cada componente posee un grupo de funcionalidades; muestra la responsabilidad y detalles de implementación. Nivel 4, Código: detalles de implementación; diagramas de clases, modelo de datos, secuencia, etc. (en la filmina 24 aparece rotulado como Nivel 3, pero es el diagrama de clases del Mainframe Facade).',
};

const W = 57;
const H = 56;
const COLORS = [C4_COLORS.system, C4_COLORS.container, C4_COLORS.component, C4_COLORS.code];

const TEXT: readonly { lines: readonly string[]; chips?: readonly string[] }[] = [
  { lines: ['Imagen genérica del sistema y sus interacciones con el exterior.', 'Nuestro sistema es una «caja negra»: solo importan sus relaciones.', 'Identifica usuarios finales y sistemas externos.'] },
  { lines: ['Contenedor: cualquier entidad que ejecuta código o almacena datos.'], chips: ['Aplicaciones web', 'Servicios web', 'Apps de escritorio', 'Bases de datos', 'Sistema de ficheros'] },
  { lines: ['Abre un contenedor y lo detalla, manteniendo el contexto.', 'Cada componente agrupa funcionalidades.', 'Muestra responsabilidades y detalles de implementación.'] },
  { lines: ['Detalles de implementación.'], chips: ['Clases', 'Modelo de datos', 'Secuencia', 'etc.'] },
];

function focusNode(levelIndex: number) {
  const level = C4_LEVELS[levelIndex];
  return level?.nodes.find((candidate) => candidate.id === level.focusId);
}

function focusPoint(levelIndex: number): string {
  const node = focusNode(levelIndex);
  return node ? `${node.x}% ${node.y}%` : '50% 50%';
}

export default function DocC4Zoom() {
  const step = useStep();
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  const current = picked ?? Math.min(step, 3);
  const text = TEXT[current];
  const color = COLORS[current];
  const target = focusNode(current);

  return (
    <ThemedSlide theme={THEME} kicker="Modelo C4 · zoom in" title="Del contexto al código" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: `${W}vw 1fr`, gap: '2.5vw', marginTop: '1.2vw', alignItems: 'start' }}>
        <div style={{ position: 'relative', width: `${W}vw`, height: `${H}vh`, overflow: 'hidden', borderRadius: 12, padding: 0, outline: `1px solid ${C.line}`, outlineOffset: '0.4vw' }}>
          {C4_LEVELS.map((level, index) => {
            const isPast = index < current;
            const isFuture = index > current;
            return (
              <motion.div
                key={level.n}
                initial={false}
                animate={{ scale: isFuture ? 0.18 : 1, opacity: isFuture ? 0 : 1 }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                style={{ position: 'absolute', inset: 0, transformOrigin: focusPoint(index - 1), pointerEvents: index === current ? 'auto' : 'none' }}
              >
                <motion.div
                  initial={false}
                  animate={{ scale: isPast ? 5 : 1, opacity: isPast ? 0 : 1 }}
                  transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                  style={{ position: 'absolute', inset: 0, transformOrigin: focusPoint(index) }}
                >
                  <Diagram width={W} height={H} nodes={level.nodes} edges={level.edges} boundaries={level.boundaries} scale={level.scale} />
                </motion.div>
              </motion.div>
            );
          })}
          {target && (
            <motion.div
              key={`hint-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.4, 1] }}
              transition={{ delay: 1, duration: 1.6 }}
              style={{ position: 'absolute', left: `${target.x}%`, top: `${target.y}%`, width: `${target.w + 1.2}vw`, height: `${target.h + 2.2}vh`, marginLeft: `${-(target.w + 1.2) / 2}vw`, marginTop: `${-(target.h + 2.2) / 2}vh`, borderRadius: 12, border: `3px solid ${COLORS[current + 1]}`, pointerEvents: 'none', zIndex: 5 }}
            >
              <span style={{ position: 'absolute', right: '-0.4vw', top: '-1.6vw', fontFamily: C.mono, fontSize: '0.8vw', fontWeight: 700, color: COLORS[current + 1], whiteSpace: 'nowrap' }}>zoom in ↘</span>
            </motion.div>
          )}
        </div>

        <div>
          <div style={{ display: 'grid', gap: '0.45vw' }}>
            {C4_LEVELS.map((level, index) => {
              const isOn = index === current;
              return (
                <button
                  key={level.n}
                  type="button"
                  onClick={(event) => { setPicked(index); event.currentTarget.blur(); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.8vw', padding: '0.45vw 0.8vw', marginLeft: `${index * 1.2}vw`, borderRadius: 8, border: `2px solid ${isOn ? COLORS[index] : C.line}`, background: isOn ? `color-mix(in srgb, ${COLORS[index]} 22%, transparent)` : 'transparent', color: isOn ? '#fff' : C.dim, font: 'inherit', fontSize: '1.05vw', fontWeight: 700, cursor: 'pointer', textAlign: 'left', transition: 'all 0.3s' }}
                >
                  <span style={{ fontFamily: C.mono, color: COLORS[index] }}>N{level.n}</span>
                  {level.name}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, delay: 0.25 }} style={{ marginTop: '1.4vw', borderLeft: `4px solid ${color}`, paddingLeft: '1vw' }}>
              <div style={{ fontWeight: 800, fontSize: '1.5vw', color, marginBottom: '0.5vw' }}>Nivel {current + 1} · {C4_LEVELS[current].name}</div>
              {text.lines.map((line) => <p key={line} style={{ fontSize: '1.12vw', lineHeight: 1.4, margin: '0 0 0.5vw' }}>{line}</p>)}
              {text.chips && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4vw', marginTop: '0.4vw' }}>
                  {text.chips.map((chip) => <span key={chip} style={{ fontSize: '0.9vw', padding: '0.2vw 0.6vw', borderRadius: 6, border: `1px solid ${color}`, color }}>{chip}</span>)}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ThemedSlide>
  );
}
