import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { ViewSketch } from './parts/doc';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Modelo 4+1',
  seccion: 'Documentar una arquitectura',
  steps: 5,
  transition: 'slide',
  notes: 'Philippe Kruchten define: "Una vista es una presentación de un modelo, la cual es una descripción completa de un sistema desde una perspectiva particular". Cada paso enfoca una vista; también se puede hacer clic en cualquier vista. Los interesados de cada vista no figuran en la filmina original: son los que propone Kruchten (usuarios finales, programadores, integradores, ingenieros de sistemas). Vista Lógica: requisitos funcionales, lo que el sistema debe hacer, funciones y servicios; enfocada en el dominio, las clases y objetos principales del "core". Vista de Despliegue: cómo se divide el sistema en componentes (archivos, bibliotecas, módulos, ejecutables, paquetes) y sus dependencias y comunicación. Vista de Procesos: flujos de trabajo y de negocio operacionales, paso a paso, de los componentes; puede involucrar requisitos no funcionales. Vista Física: cómo se distribuyen los componentes entre los nodos de la solución, incluyendo servicios. +1: casos de uso que unen las otras 4 vistas.',
};

type ViewId = 'logica' | 'despliegue' | 'procesos' | 'fisica' | 'escenarios';

interface View {
  id: ViewId;
  name: string;
  color: string;
  what: string;
  who: string;
  uml: readonly string[];
}

const VIEWS: readonly View[] = [
  { id: 'logica', name: 'Vista Lógica', color: PALETTE.blue, what: 'Requisitos funcionales: lo que el sistema debe hacer. Foco en el dominio: clases y objetos del «core».', who: 'Usuarios finales y analistas', uml: ['Diagrama de Clases', 'Diagrama de Paquetes'] },
  { id: 'despliegue', name: 'Vista de Despliegue', color: PALETTE.red, what: 'Cómo se divide el software en componentes (archivos, bibliotecas, módulos, ejecutables) y sus dependencias.', who: 'Programadores', uml: ['Diagrama de Componentes', 'Diagrama de Paquetes'] },
  { id: 'procesos', name: 'Vista de Procesos', color: PALETTE.green, what: 'Flujos de trabajo y de negocio, paso a paso, entre componentes. Puede involucrar requisitos no funcionales.', who: 'Integradores (rendimiento, concurrencia)', uml: ['Diagrama de Actividad'] },
  { id: 'fisica', name: 'Vista Física', color: PALETTE.purple, what: 'Cómo se distribuyen los componentes entre los nodos de la solución, incluyendo servicios.', who: 'Ingenieros de sistemas / infraestructura', uml: ['Diagrama de Despliegue'] },
  { id: 'escenarios', name: '+1 Escenarios', color: PALETTE.orange, what: 'Casos de uso que unen y relacionan las otras 4 vistas.', who: 'Todos los interesados', uml: ['Diagrama de Casos de Uso'] },
];

const ORDER: readonly ViewId[] = ['logica', 'despliegue', 'procesos', 'fisica', 'escenarios'];
/** Grid positions of the four views (left, top in %). */
const SLOTS: Record<Exclude<ViewId, 'escenarios'>, [number, number]> = { logica: [0, 0], despliegue: [52, 0], procesos: [0, 52], fisica: [52, 52] };

export default function Doc4Mas1() {
  const step = useStep();
  const [picked, setPicked] = useState<ViewId | null>(null);
  useEffect(() => setPicked(null), [step]);
  const selectedId = picked ?? (step > 0 ? ORDER[step - 1] : null);
  const selected = VIEWS.find((view) => view.id === selectedId);
  const isPlusOne = selectedId === 'escenarios';

  const pick = (id: ViewId) => setPicked((current) => (current === id ? null : id));

  return (
    <ThemedSlide theme={THEME} kicker="Documentar una arquitectura" title="Modelo 4+1" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '36vw 1fr', gap: '3.5vw', marginTop: '1.8vw', alignItems: 'start' }}>
        <div style={{ position: 'relative', width: '36vw', height: '27vw' }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
            {Object.entries(SLOTS).map(([id, [left, top]]) => (
              <motion.line key={id} x1="50" y1="50" x2={left + 24} y2={top + 24} stroke={PALETTE.orange} strokeWidth="0.8" strokeDasharray="2 1.5" initial={false} animate={{ opacity: isPlusOne ? 1 : 0, pathLength: isPlusOne ? 1 : 0 }} transition={{ duration: 0.6 }} />
            ))}
          </svg>
          {VIEWS.filter((view) => view.id !== 'escenarios').map((view) => {
            const [left, top] = SLOTS[view.id as Exclude<ViewId, 'escenarios'>];
            const isOn = selectedId === view.id || isPlusOne;
            const isDim = selectedId !== null && !isOn;
            return (
              <motion.button
                key={view.id}
                type="button"
                onClick={(event) => { pick(view.id); event.currentTarget.blur(); }}
                initial={false}
                animate={{ opacity: isDim ? 0.4 : 1, scale: selectedId === view.id ? 1.04 : 1 }}
                style={{ position: 'absolute', left: `${left}%`, top: `${top}%`, width: '48%', height: '48%', borderRadius: 14, border: `3px solid ${view.color}`, background: selectedId === view.id ? `color-mix(in srgb, ${view.color} 40%, #18213a)` : `color-mix(in srgb, ${view.color} 16%, #18213a)`, color: '#fff', font: 'inherit', fontWeight: 800, fontSize: '1.6vw', cursor: 'pointer', display: 'grid', placeItems: left === 0 ? (top === 0 ? 'start start' : 'end start') : top === 0 ? 'start end' : 'end end', padding: '1.2vw', textAlign: left === 0 ? 'left' : 'right', lineHeight: 1.1, transition: 'background 0.3s' }}
              >
                {view.name.replace('Vista ', 'Vista ').split(' ').map((part, index) => <span key={index} style={{ display: 'block', fontSize: index === 0 ? '1vw' : undefined, fontWeight: index === 0 ? 500 : 800, opacity: index === 0 ? 0.75 : 1 }}>{part}</span>)}
              </motion.button>
            );
          })}
          <motion.button
            type="button"
            onClick={(event) => { pick('escenarios'); event.currentTarget.blur(); }}
            initial={false}
            animate={{ scale: isPlusOne ? 1.18 : 1, boxShadow: isPlusOne ? `0 0 2.4vw ${PALETTE.orange}` : '0 0 0 transparent' }}
            style={{ position: 'absolute', left: '50%', top: '50%', width: '12vw', height: '8vw', marginLeft: '-6vw', marginTop: '-4vw', borderRadius: '50%', border: '3px solid #fff3', background: PALETTE.orange, color: '#0f1626', font: 'inherit', fontWeight: 800, fontSize: '2.6vw', cursor: 'pointer', zIndex: 2 }}
          >
            +1
          </motion.button>
          <p style={{ position: 'absolute', top: '100%', marginTop: '0.8vw', fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>clic en una vista para ver su detalle</p>
        </div>

        <div style={{ minHeight: '27vw' }}>
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div key={selected.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} style={{ borderLeft: `5px solid ${selected.color}`, paddingLeft: '1.6vw' }}>
                <div style={{ fontWeight: 800, fontSize: '2.2vw', color: selected.color }}>{selected.name}</div>
                <p style={{ fontSize: '1.35vw', lineHeight: 1.45, margin: '0.8vw 0 1.2vw' }}>{selected.what}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.6vw 1.2vw', fontSize: '1.15vw', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim }}>PARA QUIÉN</span>
                  <span>{selected.who}</span>
                  <span style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim }}>UML</span>
                  <span style={{ display: 'flex', gap: '0.5vw', flexWrap: 'wrap' }}>
                    {selected.uml.map((diagram) => <span key={diagram} style={{ padding: '0.2vw 0.7vw', borderRadius: 6, border: `1px solid ${selected.color}`, color: selected.color, fontSize: '1vw' }}>{diagram}</span>)}
                  </span>
                </div>
                <div style={{ height: '8.5vw', marginTop: '1.4vw', padding: '0.6vw', borderRadius: 10, background: C.panel }}>
                  <ViewSketch view={selected.id} color={selected.color} />
                </div>
              </motion.div>
            ) : (
              <motion.blockquote key="quote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ margin: 0, paddingLeft: '1.6vw', borderLeft: `5px solid ${C.accent}` }}>
                <p style={{ fontSize: '1.9vw', lineHeight: 1.35, fontWeight: 600, margin: 0 }}>
                  «Una vista es una presentación de un modelo: una descripción completa de un sistema <span style={{ color: C.accent }}>desde una perspectiva particular</span>».
                </p>
                <footer style={{ marginTop: '1vw', fontSize: '1.1vw', color: C.dim }}>Philippe Kruchten</footer>
              </motion.blockquote>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ThemedSlide>
  );
}
