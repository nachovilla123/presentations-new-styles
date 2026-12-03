import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Ejemplo: Telepase',
  seccion: 'Integración',
  steps: 3,
  transition: 'slide',
  notes: 'Telepase es un sistema que te permite ahorrar tiempo usando los distintos peajes de la red de autopistas sin detener el vehículo. Funciona con un dispositivo electrónico llamado TAG, colocado en el parabrisas; al pasar por las vías de TelePASE una antena lo capta y produce la apertura automática de la barrera. Análisis: actores (Usuario, Sistema de Peaje, Sistema de Pago, Instalador), procesos (Alta de Usuario, Vinculación Oblea/Usuario, Detección de Pasada, Cobro Mensual, Desvinculación de Usuario) y tecnologías (RFID, Arquitectura Web, Mobile). Preguntar a la clase antes de revelar cada columna.',
};

const COLUMNS = [
  { at: 1, title: '¿Qué actores?', color: PALETTE.blue, items: ['Usuario', 'Sistema de Peaje', 'Sistema de Pago', 'Instalador'] },
  { at: 2, title: '¿Qué procesos?', color: PALETTE.purple, items: ['Alta de Usuario', 'Vinculación Oblea/Usuario', 'Detección de Pasada', 'Cobro Mensual', 'Desvinculación Usuario'] },
  { at: 3, title: '¿Qué tecnologías?', color: PALETTE.green, items: ['RFID', 'Arquitectura Web', 'Mobile'] },
] as const;

const FRAMES = 22;
const GATE_FROM = 7;
const GATE_TO = 13;

/** Car with a TAG drives through the toll; the antenna reads it and the barrier opens. */
function TollRoad() {
  const tick = useTick(220);
  const phase = tick % FRAMES;
  const isOpen = phase >= GATE_FROM && phase <= GATE_TO;
  const isReading = phase >= GATE_FROM - 1 && phase <= GATE_FROM + 1;
  const carX = Math.min(phase, 18) * 4.4;
  return (
    <div style={{ position: 'relative', height: '17vh', marginTop: '1vw', borderRadius: 12, background: 'rgb(255 255 255 / 0.04)', overflow: 'hidden' }}>
      {/* road */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: '11vh', height: '0', borderTop: `3px dashed ${C.line}` }} />
      {/* antenna */}
      <div style={{ position: 'absolute', left: '44vw', top: '0.8vh', textAlign: 'center', width: '8vw', marginLeft: '-4vw' }}>
        <motion.div animate={{ scale: isReading ? 1.35 : 1, color: isReading ? C.accent : '#fff' }} style={{ fontSize: '2vw' }}>📡</motion.div>
        <div style={{ fontFamily: C.mono, fontSize: '0.8vw', color: isReading ? C.accent : C.dim }}>{isReading ? 'TAG leído ✓' : 'antena'}</div>
      </div>
      {/* barrier */}
      <div style={{ position: 'absolute', left: '50vw', top: '7vh', width: '0.8vw', height: '7vh', background: '#fff', borderRadius: 3 }} />
      <motion.div
        animate={{ rotate: isOpen ? -80 : 0 }}
        transition={{ duration: 0.35 }}
        style={{ position: 'absolute', left: '50.4vw', top: '7.4vh', width: '9vw', height: '0.9vh', transformOrigin: '0 50%', background: `repeating-linear-gradient(90deg, ${C.bad} 0 1vw, #fff 1vw 2vw)`, borderRadius: 3 }}
      />
      {/* car */}
      <motion.div
        animate={{ left: `${carX}vw` }}
        transition={{ duration: phase === 0 ? 0 : 0.22, ease: 'linear' }}
        style={{ position: 'absolute', top: '6.5vh', fontSize: '3.2vw', lineHeight: 1, transform: 'scaleX(-1)' }}
      >
        🚗
      </motion.div>
      <motion.div
        animate={{ left: `${carX + 2.4}vw` }}
        transition={{ duration: phase === 0 ? 0 : 0.22, ease: 'linear' }}
        style={{ position: 'absolute', top: '4.6vh', fontFamily: C.mono, fontSize: '0.75vw', fontWeight: 700, color: '#0f1626', background: C.accent, borderRadius: 4, padding: '0 0.3vw' }}
      >
        TAG
      </motion.div>
      <div style={{ position: 'absolute', right: '1.2vw', top: '1.2vh', width: '24vw', fontSize: '1.1vw', lineHeight: 1.4, color: '#fff' }}>
        Pasás el peaje <b>sin detener el vehículo</b>: la antena capta el TAG del parabrisas y abre la barrera.
      </div>
    </div>
  );
}

export default function IntegracionTelepase() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Integración de sistemas · Ejemplo" title="Sistema de Telepase" align="start">
      <TollRoad />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr 1fr', gap: '1.2vw', marginTop: '1.4vw' }}>
        {COLUMNS.map((column) => (
          <Step key={column.title} at={column.at} effect="rise" isDimmedWhenPast={step < 3}>
            <div style={{ padding: '0.9vw 1vw', borderRadius: 12, border: `2px solid ${column.color}`, background: C.panel, height: '100%', boxSizing: 'border-box' }}>
              <div style={{ fontWeight: 800, fontSize: '1.35vw', color: column.color }}>{column.title}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45vw', marginTop: '0.6vw' }}>
                {column.items.map((item) => (
                  <span key={item} style={{ padding: '0.3vw 0.7vw', borderRadius: 999, border: `1px solid ${column.color}`, fontSize: '1.05vw', color: '#fff' }}>{item}</span>
                ))}
              </div>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
