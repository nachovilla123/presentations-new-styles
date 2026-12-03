import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { EASE, FaroSlide, InP, logoHero } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Portada',
  seccion: '1. Quiénes somos y qué hicimos',
  transition: 'fade',
  notes: 'Joaquín · 0:15 — Buenas tardes. Somos el grupo 4 del curso 5504 y nuestro proyecto se llama FARO: Framework de Accesibilidad y Remediación Optimizada.',
};

export default function Portada() {
  return (
    <FaroSlide hasHeader={false} className="sl--center" style={{ background: '#fff' }}>
      <div className="faro-glow" aria-hidden="true" />
      <InP className="t-cap muted-l" delay={0.9} from="fade" style={{ position: 'absolute', top: '3.2cqw', left: '8cqw', right: '8cqw', textAlign: 'center' }}>
        Proyecto Final · UTN FRBA · Ingeniería en Sistemas de Información · 2026
      </InP>
      <motion.img
        src={logoHero}
        alt="FARO — Framework de Accesibilidad y Remediación Optimizada"
        style={{ width: '40cqw', height: 'auto', display: 'block', margin: '0 auto', position: 'relative' }}
        initial={{ opacity: 0, scale: 0.86, filter: 'blur(1.4cqw)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.3, ease: EASE }}
      />
      <InP className="t-h3 tealdk" delay={0.6} style={{ marginTop: '.4cqw' }}>
        Presentación final
      </InP>
      <InP className="t-cap muted-l" delay={0.8} style={{ marginTop: '2cqw' }}>
        Grupo 4 · Curso 5504 (K5052)
      </InP>
    </FaroSlide>
  );
}
