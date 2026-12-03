import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Qué es una API?',
  seccion: 'Integración',
  steps: 3,
  transition: 'slide',
  notes: 'Una interfaz de programación de aplicaciones (API) es un conjunto de herramientas, definiciones y protocolos que se usa para diseñar e integrar aplicaciones. Permite que un producto o servicio se comunique con otros productos y servicios, sin la necesidad de saber cómo se implementan internamente.',
};

const OPERATIONS = ['GET /productos', 'POST /ventas', 'consultarProductos()'];

export default function IntegracionApi() {
  const step = useStep();
  const tick = useTick(1100, step);
  const isBack = tick % 2 === 1;
  return (
    <ThemedSlide theme={THEME} kicker="Integración · Servicios" title="¿Qué es una API?" align="start">
      <Step at={1} effect="rise">
        <p style={{ fontSize: '1.5vw', lineHeight: 1.45, margin: '1vw 0 0', maxWidth: '72vw' }}>
          <b style={{ color: C.accent }}>Application Programming Interface</b>: conjunto de <b>herramientas, definiciones y protocolos</b> para diseñar e <b>integrar aplicaciones</b>.
        </p>
      </Step>
      <Stage height="27vh" style={{ marginTop: '2vw' }}>
        <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }}>
          <Box label="Producto A" sub="consumidor" x="2vw" y="7vh" w="15vw" color={PALETTE.blue} />
        </motion.div>
        <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }}
          style={{ position: 'absolute', left: '33vw', top: '1vh', width: '17vw', padding: '0.7vw', borderRadius: 12, border: `2px solid ${C.accent}`, background: 'rgb(255 209 102 / 0.1)', boxSizing: 'border-box' }}>
          <div style={{ fontWeight: 800, fontSize: '1.3vw', color: C.accent }}>API</div>
          {OPERATIONS.map((operation) => (
            <div key={operation} style={{ fontFamily: C.mono, fontSize: '0.9vw', color: '#fff', marginTop: '0.3vw' }}>{operation}</div>
          ))}
        </motion.div>
        <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }}
          style={{ position: 'absolute', left: '66vw', top: '1vh', width: '18vw', height: '20vh', borderRadius: 12, background: '#05070d', border: `2px solid ${C.line}`, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '0.6vw', boxSizing: 'border-box' }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.25vw', color: PALETTE.purple }}>Producto B</div>
            <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0 }} style={{ fontSize: '2.4vw', margin: '0.3vw 0' }}>?</motion.div>
            <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0 }} style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>implementación interna</motion.div>
          </div>
        </motion.div>
        {step >= 2 && !isBack && <Packet key={`r${tick}`} from={['17vw', '11vh']} to={['66vw', '11vh']} duration={1} label="req" />}
        {step >= 2 && isBack && <Packet key={`s${tick}`} from={['66vw', '11vh']} to={['17vw', '11vh']} duration={1} color={C.ok} label="res" />}
      </Stage>
      <Step at={3} effect="rise">
        <div style={{ padding: '0.8vw 1.2vw', borderLeft: `4px solid ${C.accent}`, background: C.panel, borderRadius: '0 8px 8px 0', fontSize: '1.4vw', lineHeight: 1.45 }}>
          Un producto se <b>comunica</b> con otros <b>sin saber cómo se implementan internamente</b>.
        </div>
      </Step>
    </ThemedSlide>
  );
}
