import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { NODE_BG } from './parts/doc';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Por qué documentar una arquitectura?',
  seccion: 'Documentar una arquitectura',
  steps: 4,
  transition: 'slide',
  notes: 'El resultado es el Documento de Arquitectura (SAD, Software Architecture Document). Es el "contenedor" de los atributos de calidad, permite análisis tempranos (antes de escribir código), define las asignaciones de trabajo del proyecto (qué equipo hace qué parte) y ayuda con el mantenimiento post-deployment.',
};

const REASONS = [
  { title: 'Es el «contenedor» de los atributos de calidad.', color: PALETTE.blue, section: 'Atributos de calidad', items: ['performance', 'seguridad', 'disponibilidad'] },
  { title: 'Es un buen artefacto para realizar análisis tempranos.', color: PALETTE.green, section: 'Análisis temprano', items: ['riesgos ✓', 'trade-offs ✓'] },
  { title: 'Define las asignaciones de trabajo del proyecto.', color: PALETTE.purple, section: 'Asignaciones', items: ['Equipo A → Pagos', 'Equipo B → Web'] },
  { title: 'Ayuda con el mantenimiento post-deployment.', color: PALETTE.orange, section: 'Mantenimiento', items: ['qué toco si cambia X'] },
] as const;

export default function DocPorQue() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Documentar una arquitectura" title="¿Por qué documentarla?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 30vw', gap: '4vw', marginTop: '2vw', alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: '1.1vw' }}>
          {REASONS.map((reason, index) => (
            <Step key={reason.title} at={index + 1} effect="left" isDimmedWhenPast>
              <div style={{ display: 'flex', gap: '1vw', alignItems: 'center', padding: '0.9vw 1.2vw', borderRadius: 10, background: C.panel, borderLeft: `5px solid ${reason.color}`, fontSize: '1.5vw', lineHeight: 1.3 }}>
                <span style={{ fontFamily: C.mono, color: reason.color, fontWeight: 700 }}>0{index + 1}</span>
                {reason.title}
              </div>
            </Step>
          ))}
        </div>

        <motion.div initial={{ rotate: -2, y: 20, opacity: 0 }} animate={{ rotate: -2, y: 0, opacity: 1 }} transition={{ duration: 0.6 }} style={{ background: NODE_BG, border: `2px solid ${C.line}`, borderTop: `6px solid ${C.accent}`, borderRadius: 10, padding: '1.2vw 1.4vw', boxShadow: '0 1.5vw 3vw rgb(0 0 0 / 0.35)' }}>
          <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>SAD · Software Architecture Document</div>
          <div style={{ fontWeight: 800, fontSize: '1.6vw', margin: '0.3vw 0 1vw' }}>Documento de Arquitectura</div>
          {REASONS.map((reason, index) => {
            const isOn = step > index;
            return (
              <div key={reason.section} style={{ marginBottom: '0.8vw' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6vw', fontSize: '1vw', fontWeight: 700, color: isOn ? reason.color : C.dim, transition: 'color 0.4s' }}>
                  <span style={{ fontFamily: C.mono }}>{index + 1}.</span> {reason.section}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4vw', marginTop: '0.35vw', minHeight: '1.7vw' }}>
                  {isOn
                    ? reason.items.map((item, itemIndex) => (
                        <motion.span key={item} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + itemIndex * 0.15 }} style={{ fontFamily: C.mono, fontSize: '0.8vw', padding: '0.2vw 0.5vw', borderRadius: 6, border: `1px solid ${reason.color}`, color: reason.color }}>
                          {item}
                        </motion.span>
                      ))
                    : [70, 45].map((width) => <span key={width} style={{ width: `${width}%`, height: '0.5vw', alignSelf: 'center', borderRadius: 4, background: 'rgb(255 255 255 / 0.1)' }} />)}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </ThemedSlide>
  );
}
