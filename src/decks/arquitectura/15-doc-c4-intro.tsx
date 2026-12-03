import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C4_COLORS, NODE_BG } from './parts/doc';
import { C, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Modelo C4',
  seccion: 'Documentar una arquitectura',
  steps: 4,
  transition: 'slide',
  notes: 'C4 = Context, Containers, Components, Code (la filmina original hace el chiste con el auto Citroën C4). Busca aliviar la brecha entre modelo y código. Permite comunicar la arquitectura de un sistema en función de niveles de detalle. Basado en cuatro niveles que describen el sistema con distintos grados de granularidad: Contexto, Contenedores, Componentes y Código. Un sistema de software está formado por uno o más contenedores (aplicaciones y almacenes de datos), cada uno con uno o más componentes, que a su vez se implementan con uno o más elementos de código (clases, interfaces, objetos, funciones).',
};

const LEVELS = [
  { n: 1, name: 'Contexto', item: 'Sistema de software', color: C4_COLORS.system, count: 1 },
  { n: 2, name: 'Contenedores', item: 'Contenedor', color: C4_COLORS.container, count: 3 },
  { n: 3, name: 'Componentes', item: 'Componente', color: C4_COLORS.component, count: 3 },
  { n: 4, name: 'Código', item: 'Código', color: C4_COLORS.code, count: 3 },
] as const;

const BULLETS = [
  'Busca aliviar la brecha entre modelo y código.',
  'Comunica la arquitectura de un sistema en función de niveles de detalle.',
  'Cuatro niveles, de menor a mayor granularidad.',
] as const;

export default function DocC4Intro() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Documentar una arquitectura" title={<>Modelo <span style={{ color: C.accent }}>C4</span></>} align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 44vw', gap: '3vw', marginTop: '2vw', alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: '1.1vw' }}>
          {BULLETS.map((bullet, index) => (
            <Step key={bullet} at={index + 1} effect="left" isDimmedWhenPast>
              <div style={{ fontSize: '1.45vw', lineHeight: 1.35, paddingLeft: '1vw', borderLeft: `4px solid ${C.accent}` }}>{bullet}</div>
            </Step>
          ))}
          <Step at={4} effect="rise">
            <p style={{ fontSize: '1.15vw', lineHeight: 1.45, color: C.dim, marginTop: '0.6vw' }}>
              Un <b style={{ color: C4_COLORS.system }}>sistema</b> tiene <b style={{ color: C4_COLORS.container }}>contenedores</b>, que tienen <b style={{ color: C4_COLORS.component }}>componentes</b>, implementados con <b style={{ color: C4_COLORS.code }}>código</b>.
            </p>
          </Step>
        </div>

        <div style={{ display: 'grid', gap: '1.6vw', justifyItems: 'center' }}>
          {LEVELS.map((level, row) => {
            const isShown = step >= 3;
            return (
              <motion.div key={level.n} initial={false} animate={{ opacity: isShown ? 1 : 0, y: isShown ? 0 : 20 }} transition={{ delay: isShown ? row * 0.35 : 0, duration: 0.45 }} style={{ display: 'flex', alignItems: 'center', gap: '1.2vw', width: '100%' }}>
                <div style={{ width: '9vw', textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>Nivel {level.n}</div>
                  <div style={{ fontWeight: 800, fontSize: '1.25vw', color: level.color }}>{level.name}</div>
                </div>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '0.8vw', position: 'relative' }}>
                  {row > 0 && <div style={{ position: 'absolute', left: '50%', top: '-1.6vw', height: '1.6vw', borderLeft: `2px dashed ${step >= 4 ? C.accent : C.line}` }} />}
                  {Array.from({ length: level.count }).map((_, index) => {
                    const isChain = level.count === 1 || index === 1;
                    return (
                      <div key={index} style={{ width: level.count === 1 ? '100%' : '30%', padding: '0.6vw 0.3vw', borderRadius: 8, textAlign: 'center', fontSize: '0.95vw', fontWeight: 700, border: `2px solid ${level.color}`, background: isChain ? `color-mix(in srgb, ${level.color} 32%, ${NODE_BG})` : NODE_BG, opacity: isChain || step < 4 ? 1 : 0.35, transition: 'opacity 0.5s' }}>
                        {level.item}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </ThemedSlide>
  );
}
