import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Qué propone la Arquitectura Limpia?',
  seccion: 'Clean Architecture',
  steps: 3,
  transition: 'slide',
  notes: 'Clean Architecture es una "filosofía" de diseño de software presentada por Robert C. Martin (Uncle Bob) en su libro de 2017, "Clean Architecture: A Craftsman\'s Guide to Software Structure and Design". Se refiere a la organización del código en componentes o módulos separados y a cómo esos elementos se relacionan entre sí. Una de sus principales características es que ayuda a diseñar aplicaciones con muy bajo acoplamiento y alta cohesión.',
};

const POINTS = [
  { k: 'QUÉ ES', text: <>Una <b>“filosofía”</b> de diseño de software presentada por <b>Robert C. Martin</b> en su libro de 2017.</>, color: PALETTE.yellow },
  { k: 'DE QUÉ TRATA', text: <>Cómo organizar el código en <b>componentes o módulos separados</b> y cómo se relacionan entre sí.</>, color: PALETTE.teal },
  { k: 'PARA QUÉ', text: <>Diseñar aplicaciones con <b>muy bajo acoplamiento</b> y <b>alta cohesión</b>.</>, color: PALETTE.blue },
] as const;

/** Three modules: tangled at first, then grouped and with few, clean links (step 3). */
function Modules() {
  const step = useStep();
  const isClean = step >= 3;
  const groups = [
    { x: 30, y: 30, color: PALETTE.yellow },
    { x: 150, y: 30, color: PALETTE.red },
    { x: 90, y: 130, color: PALETTE.teal },
  ];
  // Messy positions: the dots of each module are scattered across the canvas.
  const messy = [[160, 140], [40, 150], [120, 60], [70, 40], [180, 90], [20, 90], [140, 170], [100, 110], [60, 120]];
  const dots = groups.flatMap((group, groupIndex) => [0, 1, 2].map((dotIndex) => {
    const index = groupIndex * 3 + dotIndex;
    const clean = [group.x + (dotIndex % 2) * 26, group.y + Math.floor(dotIndex / 2) * 26];
    const at = isClean ? clean : messy[index];
    return { key: index, color: group.color, x: at[0], y: at[1] };
  }));
  const messyLinks = [[0, 4], [1, 7], [2, 6], [3, 8], [5, 1], [6, 0], [7, 3], [8, 2], [4, 5], [0, 8], [2, 3]];
  const cleanLinks = [[1, 5], [7, 3]];
  const links = isClean ? cleanLinks : messyLinks;
  return (
    <svg viewBox="0 0 230 210" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
      {isClean && groups.map((group) => (
        <motion.rect key={group.color} x={group.x - 14} y={group.y - 14} width={54} height={54} rx={8} fill="none" stroke={group.color} strokeWidth={1.2} strokeDasharray="4 3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} />
      ))}
      {links.map(([a, b]) => (
        <motion.line key={`${isClean}-${a}-${b}`} initial={{ opacity: 0 }} animate={{ opacity: 1, x1: dots[a].x, y1: dots[a].y, x2: dots[b].x, y2: dots[b].y }} transition={{ duration: 0.8 }} stroke={isClean ? C.accent : C.bad} strokeWidth={isClean ? 1.6 : 0.9} />
      ))}
      {dots.map((dot) => (
        <motion.circle key={dot.key} r={7} fill={dot.color} initial={false} animate={{ cx: dot.x, cy: dot.y }} transition={{ type: 'spring', stiffness: 90, damping: 14 }} />
      ))}
      <text x={115} y={208} textAnchor="middle" fill={isClean ? C.ok : C.bad} fontSize={11} fontWeight={700}>
        {isClean ? 'bajo acoplamiento · alta cohesión' : 'todo conoce a todo'}
      </text>
    </svg>
  );
}

export default function CleanQuePropone() {
  return (
    <ThemedSlide theme={THEME} kicker="Clean Architecture · ¿qué propone?" title="La Arquitectura Limpia" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '3vw', marginTop: '2vw', alignItems: 'center' }}>
        <div style={{ display: 'grid', gap: '1.3vw' }}>
          {POINTS.map((point, index) => (
            <Step key={point.k} at={index + 1} effect="left" isDimmedWhenPast>
              <div style={{ padding: '1vw 1.3vw', borderLeft: `4px solid ${point.color}`, background: C.panel, borderRadius: '0 10px 10px 0' }}>
                <div style={{ fontFamily: C.mono, fontSize: '0.95vw', fontWeight: 700, color: point.color, letterSpacing: '0.05em' }}>{point.k}</div>
                <div style={{ fontSize: '1.5vw', lineHeight: 1.4, marginTop: '0.3vw' }}>{point.text}</div>
              </div>
            </Step>
          ))}
        </div>
        <div style={{ height: '46vh' }}>
          <Modules />
        </div>
      </div>
    </ThemedSlide>
  );
}
