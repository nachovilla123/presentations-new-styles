import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Hi } from './parts/apis-colas';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'GraphQL: qué es',
  seccion: 'Integración · APIs',
  steps: 3,
  transition: 'slide',
  notes: 'GraphQL es un lenguaje de consulta para APIs y un tiempo de ejecución para completar esas consultas con los datos existentes. Proporciona una descripción completa y comprensible de los datos de la API, les da a los clientes el poder de pedir exactamente lo que necesitan y nada más, facilita la evolución de las APIs en el tiempo y habilita herramientas poderosas para desarrolladores. Fue desarrollado por Facebook para uso interno y liberado en 2015; simplifica la consulta, se apoya sobre HTTP y tiene un esquema tipado.',
};

const PINK = PALETTE.pink;
const HEX = [[50, 6], [88, 28], [88, 72], [50, 94], [12, 72], [12, 28]] as const;

/** GraphQL mark drawn with SVG: hexagon of nodes + inner triangle. */
function Logo({ isDrawn }: { isDrawn: boolean }) {
  const hexPath = `M${HEX.map(([x, y]) => `${x} ${y}`).join(' L')} Z`;
  return (
    <svg viewBox="0 0 100 100" style={{ width: '15vw', height: '15vw' }}>
      <motion.path d={hexPath} fill="none" stroke={PINK} strokeWidth={3} initial={false} animate={{ pathLength: isDrawn ? 1 : 0 }} transition={{ duration: 1.2 }} />
      <motion.path d="M50 6 L88 72 L12 72 Z" fill="none" stroke={PINK} strokeWidth={3} initial={false} animate={{ pathLength: isDrawn ? 1 : 0 }} transition={{ duration: 1.2, delay: 0.4 }} />
      {HEX.map(([x, y], index) => (
        <motion.circle key={index} cx={x} cy={y} r={7} fill={PINK} initial={false} animate={{ scale: isDrawn ? 1 : 0 }} transition={{ delay: 0.8 + index * 0.08, type: 'spring' }} />
      ))}
    </svg>
  );
}

const FEATURES = ['Facebook, uso interno → 2015', 'Simplifica la consulta', 'Se apoya sobre HTTP', 'Esquema tipado'] as const;

export default function GraphqlQueEs() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Integración · APIs" title="GraphQL" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '3vw', alignItems: 'center', marginTop: '1.6vw' }}>
        <div style={{ display: 'grid', gap: '1.6vw' }}>
          <Step at={1} effect="left" isDimmedWhenPast>
            <p style={{ fontSize: '1.8vw', lineHeight: 1.4, margin: 0 }}>
              Un <Hi color={PINK}>lenguaje de consulta</Hi> para APIs y un <Hi color={PINK}>tiempo de ejecución</Hi> que resuelve esas consultas con los datos existentes.
            </p>
          </Step>
          <Step at={2} effect="left" isDimmedWhenPast>
            <p style={{ fontSize: '1.8vw', lineHeight: 1.4, margin: 0 }}>
              Describe todos los datos de la API y deja que el cliente pida <Hi>exactamente lo que necesita, y nada más</Hi>.
            </p>
          </Step>
          <Step at={3} effect="rise">
            <div className="chips">
              {FEATURES.map((feature) => <span key={feature} className="chip" style={{ fontSize: '1.15vw' }}>{feature}</span>)}
            </div>
          </Step>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Logo isDrawn={step >= 1} />
          <div style={{ fontSize: '2.2vw', fontWeight: 700, color: PINK, opacity: step >= 1 ? 1 : 0.2, transition: 'opacity 0.6s' }}>GraphQL</div>
          <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim }}>un endpoint · esquema tipado</div>
        </div>
      </div>
    </ThemedSlide>
  );
}
