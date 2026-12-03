import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { EASE, FaroSlide, In, InP, Rule, useShown, Words } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Qué es FARO',
  seccion: '1. Quiénes somos y qué hicimos',
  transition: 'slide',
  steps: 2,
  notes:
    'Joaquín · 0:40 — El objetivo del proyecto fue construir, para diciembre de 2026, una herramienta SaaS que audita la accesibilidad de un sitio web y la corrige en su código fuente, para personas con discapacidad visual y motriz. [paso 1] No es un overlay: FARO cambia el código. Esta página estaba en español pero le decía al lector de pantalla que estaba en inglés, y la corrección es una línea. [paso 2] Y cada cambio lo aprueba una persona: FARO nunca lo mergea solo. → Julián les cuenta hasta dónde llega.',
};

export default function QueEsFaro() {
  const isFixed = useShown(1);
  return (
    <FaroSlide style={{ padding: '6cqw 7cqw', display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '4.5cqw', alignItems: 'center' }}>
      <div>
        <InP className="kicker" from="fade">
          Objetivo general
        </InP>
        <p className="t-h1" style={{ margin: '1cqw 0 0', fontSize: '4.3cqw', lineHeight: 1.1 }}>
          <Words text="Auditar la accesibilidad de un sitio web y corregirla en su código fuente." delay={0.15} stagger={0.045} />
        </p>
        <Rule delay={0.9} style={{ margin: '2.2cqw 0 1.6cqw' }} />
        <InP delay={1.05} style={{ margin: 0, fontSize: '2cqw', fontWeight: 500, color: '#496f7f', whiteSpace: 'nowrap' }}>
          Para personas con discapacidad visual y motriz.
        </InP>
      </div>
      <In
        at={1}
        from="right"
        role="img"
        aria-label="Ejemplo de una corrección de FARO: un Pull Request cambia el idioma declarado de la página de inglés a español, y lo aprueba una persona."
        style={{ background: '#f5f9fa', border: '.18cqw solid #dceaee', borderRadius: '1.2cqw', padding: '2.2cqw', display: 'flex', flexDirection: 'column', gap: '1.4cqw', boxShadow: '0 .5cqw 2cqw rgba(19,53,83,.12)' }}
      >
        <div style={{ display: 'flex', gap: '.6cqw' }}>
          <span className="tag tag--det" style={{ fontSize: '1.2cqw' }}>WCAG 3.1.1</span>
          <span className="tag tag--pr" style={{ fontSize: '1.2cqw' }}>Pull Request</span>
        </div>
        <div className="diff mono" style={{ fontSize: '1.7cqw' }}>
          <motion.div
            className="del"
            initial={false}
            animate={{ opacity: isFixed ? 1 : 0.4 }}
            transition={{ duration: 0.4 }}
          >
            {'−  <html lang="en">'}
          </motion.div>
          <motion.div
            className="add"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: isFixed ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
            transition={{ duration: 0.9, delay: isFixed ? 0.55 : 0, ease: EASE }}
          >
            {'+  <html lang="es">'}
          </motion.div>
        </div>
        <InP at={2} from="pop" style={{ margin: 0, fontSize: '1.6cqw', fontWeight: 700, color: '#1d6b4f', transformOrigin: 'left center' }}>
          ✓ Lo aprueba una persona
        </InP>
      </In>
    </FaroSlide>
  );
}
