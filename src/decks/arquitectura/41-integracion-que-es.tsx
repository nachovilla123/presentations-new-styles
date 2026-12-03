import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { StepBullets } from './parts/integracion';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Qué es integrar sistemas?',
  seccion: 'Integración',
  steps: 4,
  transition: 'slide',
  notes: 'Integrar sistemas es establecer una comunicación entre ellos; es compartir datos y funcionalidades entre dos o más sistemas; es abrir el universo "cerrado" sobre el que fue pensado y diseñado un sistema; es aumentar la cohesión de un sistema evitando duplicar lógicas existentes.',
};

const ITEMS = [
  { k: 'COMUNICAR', text: 'Establecer una comunicación entre ellos.' },
  { k: 'COMPARTIR', text: 'Compartir datos y funcionalidades entre dos o más sistemas.' },
  { k: 'ABRIR', text: 'Abrir el universo “cerrado” sobre el que fue pensado y diseñado un sistema.', color: PALETTE.blue },
  { k: 'COHESIÓN', text: 'Aumentar la cohesión evitando duplicar lógicas existentes.', color: PALETTE.green },
] as const;

export default function IntegracionQueEs() {
  const step = useStep();
  const tick = useTick(1100, step);
  const isOpen = step >= 3;
  return (
    <ThemedSlide theme={THEME} kicker="Integración de sistemas" title="¿Qué es integrar sistemas?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '2.5vw', marginTop: '1.4vw' }}>
        <StepBullets items={ITEMS} />
        <Stage height="44vh" style={{ marginTop: 0 }}>
          {/* closed universe border around system A */}
          <motion.div
            animate={{ opacity: isOpen ? 0.25 : 1, borderStyle: isOpen ? 'dashed' : 'solid' }}
            style={{ position: 'absolute', left: '0', top: '6vh', width: '15vw', height: '22vh', border: `2px solid ${C.bad}`, borderRadius: 14 }}
          />
          <Box label="Sistema A" sub={step >= 4 ? 'usa la lógica de B' : 'su propia lógica'} x="1.5vw" y="10vh" w="12vw" color={PALETTE.blue} />
          <Box label="Sistema B" sub="datos + funciones" x="25vw" y="10vh" w="12vw" color={PALETTE.purple} isDim={step < 1} />
          <svg style={{ position: 'absolute', left: '13.5vw', top: '14vh', width: '11.5vw', height: '2vh', overflow: 'visible' }}>
            <motion.line x1="0" y1="8" x2="100%" y2="8" stroke={C.accent} strokeWidth={2} strokeDasharray="6 5" initial={false} animate={{ opacity: step >= 1 ? 1 : 0 }} />
          </svg>
          {step >= 2 && tick % 2 === 0 && <Packet key={`a${tick}`} from={['13.5vw', '15vh']} to={['25vw', '15vh']} label="?" />}
          {step >= 2 && tick % 2 === 1 && <Packet key={`b${tick}`} from={['25vw', '15vh']} to={['13.5vw', '15vh']} color={C.ok} label="✓" />}
          {/* duplicated logic that disappears */}
          <motion.div
            initial={false}
            animate={{ opacity: step >= 4 ? 0 : step >= 1 ? 1 : 0, scale: step >= 4 ? 0.6 : 1 }}
            transition={{ duration: 0.5 }}
            style={{ position: 'absolute', left: '1.5vw', top: '31vh', width: '12vw', padding: '0.5vw', borderRadius: 8, border: `2px dashed ${C.bad}`, color: C.bad, fontFamily: C.mono, fontSize: '0.95vw', textAlign: 'center' }}
          >
            lógica duplicada
          </motion.div>
          <motion.div
            initial={false}
            animate={{ opacity: step >= 4 ? 1 : 0 }}
            style={{ position: 'absolute', left: '1.5vw', top: '31vh', width: '35.5vw', fontFamily: C.mono, fontSize: '1vw', color: C.ok, textAlign: 'center' }}
          >
            sin copias: A consulta a B
          </motion.div>
        </Stage>
      </div>
    </ThemedSlide>
  );
}
