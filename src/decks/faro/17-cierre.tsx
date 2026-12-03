import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { EASE, FaroSlide, InP, logoHero } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Cierre',
  seccion: '4. A dónde vamos',
  transition: 'fade',
  notes: 'Joaquín · 0:25 — FARO corrige el código, no pone un parche encima, y le deja al equipo lo que necesita criterio humano. Gracias. Quedamos para las preguntas.',
};

export default function Cierre() {
  return (
    <FaroSlide hasHeader={false} className="sl--center" style={{ background: '#fff' }}>
      <div className="faro-glow" aria-hidden="true" />
      <motion.img
        src={logoHero}
        alt="FARO — Framework de Accesibilidad y Remediación Optimizada"
        style={{ width: '36cqw', height: 'auto', display: 'block', margin: '0 auto', position: 'relative' }}
        initial={{ opacity: 0, scale: 0.86, filter: 'blur(1.4cqw)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.3, ease: EASE }}
      />
      <InP className="t-h3" delay={0.6} style={{ marginTop: '.6cqw' }}>
        Gracias. ¿Preguntas?
      </InP>
      <InP className="t-cap tealdk" delay={0.8} style={{ marginTop: '1.4cqw', fontWeight: 700 }}>
        utn.faro@gmail.com
      </InP>
      <InP className="t-cap muted-l" from="fade" delay={1.1} style={{ marginTop: '2cqw' }}>
        Maiolo · Nuñez · Ruival · Verger · Villarruel — UTN FRBA · Grupo 4 · Curso 5504
      </InP>
    </FaroSlide>
  );
}
