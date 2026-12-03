import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C4_COLORS, DiagramNode, type DNode } from './parts/doc';
import { C, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Modelo C4: notación',
  seccion: 'Documentar una arquitectura',
  steps: 3,
  transition: 'slide',
  notes: 'Cada elemento lleva {nombre}, [tipo: tecnología] y {descripción}. Las relaciones son flechas con {descripción} y [tecnología]. Formas habituales: límite punteado del sistema, contenedor, base de datos (cilindro), app móvil, navegador web, persona, y en gris los sistemas existentes (externos). Se puede hacer clic en cada elemento para ver qué representa.',
};

interface Item {
  node: DNode;
  info: string;
  at: number;
}

const base = { id: '', x: 0, y: 0, w: 11.5, h: 11 } as const;

const ITEMS: readonly Item[] = [
  { at: 1, node: { ...base, id: 'person', kind: 'person', name: '{nombre}', tech: 'Persona', desc: '{descripción}' }, info: 'Persona: un usuario o rol que usa el sistema.' },
  { at: 1, node: { ...base, id: 'system', kind: 'system', name: '{nombre}', tech: 'Sistema de software', desc: '{descripción}' }, info: 'Sistema de software: lo que entrega valor a sus usuarios. Nivel 1.' },
  { at: 1, node: { ...base, id: 'container', kind: 'container', name: '{nombre}', tech: 'Contenedor: tecnología', desc: '{descripción}' }, info: 'Contenedor: algo que ejecuta código o guarda datos. Nivel 2.' },
  { at: 1, node: { ...base, id: 'component', kind: 'component', name: '{nombre}', tech: 'Componente: tecnología', desc: '{descripción}' }, info: 'Componente: un grupo de funcionalidades dentro de un contenedor. Nivel 3.' },
  { at: 2, node: { ...base, id: 'db', kind: 'db', name: 'Base de datos', tech: 'Contenedor' }, info: 'Contenedor que almacena datos: se dibuja como cilindro.' },
  { at: 2, node: { ...base, id: 'mobile', kind: 'mobile', name: 'App móvil', tech: 'Contenedor' }, info: 'Contenedor que corre en el celular del usuario.' },
  { at: 2, node: { ...base, id: 'browser', kind: 'browser', name: 'Navegador web', tech: 'Contenedor' }, info: 'Contenedor que corre en el navegador (por ejemplo, una SPA).' },
  { at: 2, node: { ...base, id: 'external', kind: 'external', name: 'Sistema existente', tech: 'Sistema de software' }, info: 'En gris: sistemas que ya existen y no estamos modelando.' },
];

const STEP_HINT = [
  '',
  'Cada caja dice qué es, de qué tipo y tecnología, y qué hace.',
  'La forma ayuda a reconocer el tipo de contenedor.',
  'Límites punteados agrupan; las flechas describen la relación y su tecnología.',
] as const;

export default function DocC4Notacion() {
  const step = useStep();
  const [picked, setPicked] = useState<string | null>(null);
  useEffect(() => setPicked(null), [step]);
  const pickedItem = ITEMS.find((item) => item.node.id === picked);

  return (
    <ThemedSlide theme={THEME} kicker="Modelo C4" title="Notación" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2.6vw 1.6vw', marginTop: '2.6vw', justifyItems: 'center' }}>
        {ITEMS.map((item) => (
          <Step key={item.node.id} at={item.at} effect="pop" delay={(ITEMS.indexOf(item) % 4) * 0.1}>
            <button type="button" onClick={(event) => { setPicked(item.node.id); event.currentTarget.blur(); }} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit', color: 'inherit' }}>
              <DiagramNode node={item.node} isStatic isHot={picked === item.node.id} isDim={picked !== null && picked !== item.node.id} />
            </button>
          </Step>
        ))}
      </div>

      <Step at={3} effect="rise">
        <div style={{ display: 'flex', alignItems: 'center', gap: '3vw', marginTop: '2vw', justifyContent: 'center' }}>
          <div style={{ width: '17vw', height: '7vh', border: `2px dashed ${C4_COLORS.system}`, borderRadius: 10, display: 'flex', alignItems: 'flex-end', padding: '0.4vw 0.6vw', boxSizing: 'border-box' }}>
            <span style={{ fontFamily: C.mono, fontSize: '0.8vw', color: C4_COLORS.system }}>Internet Banking System [Sistema de software]</span>
          </div>
          <div style={{ position: 'relative', width: '20vw' }}>
            <svg viewBox="0 0 200 20" style={{ width: '100%' }}>
              <motion.path d="M2 10 H190" stroke="rgb(255 255 255 / 0.75)" strokeWidth="2" strokeDasharray="7 5" initial={{ pathLength: 0 }} animate={{ pathLength: step >= 3 ? 1 : 0 }} transition={{ duration: 0.8, delay: 0.3 }} />
              <path d="M188 4 L198 10 L188 16 z" fill="rgb(255 255 255 / 0.75)" />
            </svg>
            <div style={{ textAlign: 'center', fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>{'{descripción}'} [tecnología]</div>
          </div>
        </div>
      </Step>

      <div style={{ marginTop: '1.4vw', minHeight: '3vw', textAlign: 'center' }}>
        <AnimatePresence mode="wait">
          <motion.p key={pickedItem?.node.id ?? `step-${step}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ margin: 0, fontSize: '1.3vw', color: pickedItem ? C.accent : '#fff' }}>
            {pickedItem ? pickedItem.info : STEP_HINT[step]}
          </motion.p>
        </AnimatePresence>
      </div>
    </ThemedSlide>
  );
}
