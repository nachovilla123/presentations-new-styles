import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { BD_APPS, BdBullets, DbCylinder } from './parts/bdkafka';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'BD compartida: ventajas',
  seccion: 'Integración',
  steps: 3,
  transition: 'slide',
  notes: 'Es simple de implementar: alcanza con que cada componente tenga acceso a la base. Cada componente puede estar resuelto en diferente stack tecnológico: la base es el "idioma común". Cada componente de lógica de negocio es independiente en su disponibilidad: si Logística se cae, Ventas y Facturación siguen funcionando porque no se llaman entre sí (siempre que la base siga arriba).',
};

const ITEMS = [
  { k: 'SIMPLE', text: 'Es simple de implementar: alcanza con una conexión a la base.' },
  { k: 'MULTI-STACK', text: 'Cada componente puede usar un stack tecnológico distinto.', color: PALETTE.blue },
  { k: 'DISPONIBILIDAD', text: 'Cada componente es independiente en su disponibilidad.', color: PALETTE.green },
] as const;

const CONNECTIONS = ['jdbc:postgresql://bd/central', 'Server=bd;Database=central', 'postgresql://bd/central'];

export default function BdVentajas() {
  const step = useStep();
  const tick = useTick(800, step);
  const isDown = step >= 3;
  return (
    <ThemedSlide theme={THEME} kicker="Base de datos compartida" title="¿Por qué se usa tanto?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: '2.5vw', marginTop: '1.2vw' }}>
        <BdBullets items={ITEMS} />
        <Stage height="46vh" style={{ marginTop: 0 }}>
          <WireLayer>
            {BD_APPS.map((app, index) => (
              <Wire key={app.name} x1={16 + index * 34} y1={26} x2={50} y2={60} color={app.color} isActive={!(isDown && index === 2)} />
            ))}
          </WireLayer>
          {BD_APPS.map((app, index) => {
            const isDead = isDown && index === 2;
            return (
              <Box key={app.name} label={app.name} sub={isDead ? 'caída ✕' : isDown ? 'sigue OK ✓' : 'app'} color={app.color} x={`${index * 34}%`} y="0" w="32%" isDead={isDead}>
                <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0, height: step >= 2 ? 'auto' : 0 }} style={{ overflow: 'hidden' }}>
                  <span style={{ display: 'inline-block', marginTop: '0.4vw', padding: '0.1vw 0.6vw', borderRadius: 999, background: app.color, color: '#0f1626', fontFamily: C.mono, fontWeight: 700, fontSize: '0.9vw' }}>{app.stack}</span>
                </motion.div>
                <motion.div initial={false} animate={{ opacity: step === 1 ? 1 : 0, height: step === 1 ? 'auto' : 0 }} style={{ overflow: 'hidden', fontFamily: C.mono, fontSize: '0.75vw', color: C.accent, marginTop: '0.3vw', wordBreak: 'break-all' }}>
                  {CONNECTIONS[index]}
                </motion.div>
              </Box>
            );
          })}
          <div style={{ position: 'absolute', left: 'calc(50% - 5vw)', top: '22vh' }}>
            <DbCylinder label="BD central" sub="SQL" width="10vw" />
          </div>
          {step >= 1 && tick % 3 === 0 && BD_APPS.map((app, index) => (isDown && index === 2 ? null : (
            <Packet key={`${tick}-${app.name}`} from={[`${16 + index * 34}%`, '12vh']} to={['50%', '28vh']} color={app.color} duration={0.8} />
          )))}
        </Stage>
      </div>
    </ThemedSlide>
  );
}
