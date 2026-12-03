import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { BD_APPS, BdBullets, DbCylinder } from './parts/bdkafka';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'BD compartida: la idea',
  seccion: 'Integración',
  steps: 3,
  transition: 'slide',
  notes: 'Se utiliza una Base de Datos central para integrar los componentes. Está centrado en la integración de datos, no de uso de funcionalidad: nadie invoca a nadie, cada uno lee lo que el otro escribió. Permite integración asincrónica y sincrónica: un componente puede consultar el dato apenas se escribe o procesarlo más tarde (por ejemplo, en un batch nocturno).',
};

const ITEMS = [
  { k: 'BASE CENTRAL', text: 'Una base de datos central integra a todos los componentes.' },
  { k: 'DATOS, NO FUNCIONALIDAD', text: 'Nadie llama a nadie: uno escribe, otro lee.', color: PALETTE.blue },
  { k: 'SINCRÓNICA Y ASINCRÓNICA', text: 'Se puede leer al instante… o más tarde, en un batch.', color: PALETTE.green },
] as const;

export default function BdIdea() {
  const step = useStep();
  const tick = useTick(900, step);
  const phase = tick % 6;
  const orders = step >= 2 ? Math.floor(tick / 6) + 1 + (phase >= 1 ? 1 : 0) : 3;
  return (
    <ThemedSlide theme={THEME} kicker="Base de datos compartida" title="Una base para todos" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: '2.5vw', marginTop: '1.2vw' }}>
        <BdBullets items={ITEMS} />
        <Stage height="46vh" style={{ marginTop: 0 }}>
          <WireLayer>
            {BD_APPS.map((app, index) => (
              <Wire key={app.name} x1={16 + index * 34} y1={20} x2={50} y2={58} color={app.color} isActive={step >= 1} />
            ))}
          </WireLayer>
          {BD_APPS.map((app, index) => {
            const label = step >= 2 && index === 0 ? 'escribe pedido' : step >= 2 && index === 1 ? 'lee al instante' : step >= 3 && index === 2 ? 'lee en batch 🌙' : 'app';
            return <Box key={app.name} label={app.name} sub={label} color={app.color} x={`${index * 34}%`} y="0" w="32%" />;
          })}
          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: step >= 1 ? 1 : 0.15, scale: step >= 1 ? 1 : 0.85 }} transition={{ duration: 0.5 }} style={{ position: 'absolute', left: 'calc(50% - 5vw)', top: '21vh' }}>
            <DbCylinder label="BD central" sub={`pedidos: ${orders}`} width="10vw" glow={step >= 2 && phase === 1 ? 1 : 0} />
          </motion.div>
          {step >= 2 && phase === 0 && <Packet key={`w${tick}`} from={['16%', '9vh']} to={['50%', '27vh']} color={PALETTE.orange} label="+" />}
          {step >= 2 && phase === 2 && <Packet key={`r${tick}`} from={['50%', '27vh']} to={['50%', '9vh']} color={PALETTE.purple} label="?" />}
          {step >= 3 && phase === 4 && [0, 0.15, 0.3].map((delay) => <Packet key={`b${tick}-${delay}`} from={['50%', '27vh']} to={['84%', '9vh']} color={PALETTE.teal} delay={delay} />)}
          {step >= 2 && (
            <div style={{ position: 'absolute', left: 0, bottom: 0, fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>
              Ventas nunca llama a Facturación: solo comparten la tabla <span style={{ color: C.accent }}>pedidos</span>.
            </div>
          )}
        </Stage>
      </div>
    </ThemedSlide>
  );
}
