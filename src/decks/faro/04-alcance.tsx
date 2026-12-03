import { motion } from 'motion/react';
import { Fragment } from 'react';
import type { SlideMeta } from '../../deck';
import { Count, EASE, FaroSlide, In, InP, Words } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Alcance',
  seccion: '1. Quiénes somos y qué hicimos',
  transition: 'slide',
  steps: 2,
  notes:
    'Julián · 0:50 — A efectos del proyecto, se asumió como alcance funcional este subconjunto. WCAG 2.2 tiene 55 criterios de nivel A y AA. FARO corrige 27 y lo entrega como un Pull Request. Detecta otros 11 que necesitan una decisión humana, y los deja en un Issue. Los 17 que quedan afuera necesitan comportamiento dinámico, varias páginas o multimedia: están en el roadmap. [paso 1] El producto tiene cuatro módulos: consola web, auditoría, remediación y GitHub App. [paso 2] Y estos límites: visual y motriz, niveles A y AA, solo GitHub, y nunca se mergea solo.',
};

const SEGMENTOS = [
  { n: 27, texto: 'los corrige', ancho: '49.1%', style: { background: '#155e6b', color: '#fff' } },
  { n: 11, texto: 'los detecta', ancho: '20%', style: { background: '#90dfde', color: '#0c2236' } },
  { n: 17, texto: 'afuera', ancho: '30.9%', style: { background: '#eef3f5', color: '#61767f', boxShadow: 'inset 0 0 0 .2cqw #cddfe4' } },
] as const;

const MODULOS = ['Consola web', 'Auditoría', 'Remediación', 'GitHub App'] as const;
const LIMITES = ['Visual y motriz', 'Niveles A y AA', 'Solo GitHub', 'Nunca auto-merge'] as const;

export default function Alcance() {
  return (
    <FaroSlide style={{ padding: '5cqw 7cqw 3cqw', gap: 0, justifyContent: 'flex-start' }}>
      <p className="t-h2" style={{ margin: 0 }}>
        <Words text="Alcance del proyecto" />
      </p>
      <InP delay={0.25} style={{ margin: '.5cqw 0 0', fontSize: '2.2cqw', fontWeight: 500, color: '#496f7f' }}>
        A efectos del proyecto, se asumió este alcance funcional
      </InP>

      <InP className="kicker" from="fade" delay={0.45} style={{ marginTop: '2.6cqw' }}>
        WCAG 2.2 · 55 criterios de nivel A y AA
      </InP>
      <div className="propbar" style={{ marginTop: '.8cqw' }} role="img" aria-label="De los 55 criterios: FARO corrige 27; detecta otros 11 y los delega con un Issue; 17 quedan fuera del alcance.">
        {SEGMENTOS.map((segmento, index) => (
          <motion.span
            key={segmento.texto}
            style={segmento.style}
            initial={{ width: '0%' }}
            animate={{ width: segmento.ancho }}
            transition={{ duration: 0.9, delay: 0.6 + index * 0.45, ease: EASE }}
          >
            <Count to={segmento.n} delay={0.6 + index * 0.45} duration={0.9} />
            &nbsp;· {segmento.texto}
          </motion.span>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '49.1% 20% 30.9%', marginTop: '.9cqw', fontSize: '1.4cqw', color: '#496f7f', lineHeight: 1.35 }}>
        <In from="fade" delay={1.1} style={{ paddingRight: '1.5cqw' }}>Pull Request con la corrección</In>
        <In from="fade" delay={1.55} style={{ paddingRight: '1cqw' }}>Delegados en Issues</In>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.1cqw', fontSize: '1.3cqw', lineHeight: 1.3 }}>
          {[
            ['8', 'comportamiento dinámico'],
            ['6', 'varias páginas'],
            ['3', 'multimedia'],
          ].map(([n, texto], index) => (
            <In key={texto} from="left" delay={1.95 + index * 0.12}>
              <b style={{ color: '#133553' }}>{n}</b>&nbsp; {texto}
            </In>
          ))}
        </div>
      </div>

      <InP at={1} className="kicker" from="fade" style={{ marginTop: '2.4cqw' }}>
        Módulos
      </InP>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1cqw', marginTop: '.8cqw' }}>
        {MODULOS.map((modulo, index) => (
          <Fragment key={modulo}>
            {index > 0 && (
              <In at={1} from="left" delay={index * 0.22 - 0.1}>
                <span aria-hidden="true" className="modulo-flecha">→</span>
              </In>
            )}
            <In at={1} from="pop" delay={index * 0.22}>
              <span className="modulo" style={{ display: 'block' }}>{modulo}</span>
            </In>
          </Fragment>
        ))}
      </div>

      <InP at={2} className="kicker" from="fade" style={{ marginTop: '2cqw' }}>
        Límites
      </InP>
      <div style={{ display: 'flex', gap: '.8cqw', flexWrap: 'wrap', marginTop: '.8cqw' }}>
        {LIMITES.map((limite, index) => (
          <In key={limite} at={2} from="pop" delay={0.1 + index * 0.1}>
            <span className="limite">{limite}</span>
          </In>
        ))}
      </div>
    </FaroSlide>
  );
}
