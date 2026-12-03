import { AnimatePresence, motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { BD_APPS } from './parts/bdkafka';
import { Box, C, Note, PALETTE, Stage, THEME, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'BD compartida: acoplamiento',
  seccion: 'Integración',
  steps: 4,
  transition: 'slide',
  notes: 'El acoplamiento a los modelos puede ser elevado: cada sistema conoce y depende de tablas y columnas que "pertenecen" a otro. Por eso es difícil de cambiar: un cambio de esquema que necesita un sistema (acá, Facturación renombra dni a nro_documento) rompe a los demás. Cada cambio obliga a coordinar equipos, migraciones y despliegues en simultáneo.',
};

const COLUMNS = ['id', 'nombre', 'dni', 'email'] as const;
const STAGE_H = 44; // vh
const ROW_H = 5; // vh
const TABLE_TOP = 4; // vh
const APP_GAP = 14.5; // vh

export default function BdAcoplamiento() {
  const step = useStep();
  const isRenamed = step >= 2;
  const isBroken = step >= 3;
  const dniY = ((TABLE_TOP + ROW_H + 2 * ROW_H + ROW_H / 2) / STAGE_H) * 100;
  return (
    <ThemedSlide theme={THEME} kicker="Problemas 2 y 3" title="Cambio acá, error allá" align="start">
      <Stage height={`${STAGE_H}vh`}>
        <WireLayer>
          {BD_APPS.map((app, index) => (
            <Wire key={app.name} x1={40} y1={((index * APP_GAP + 5) / STAGE_H) * 100} x2={60} y2={dniY} color={isBroken && index !== 1 ? C.bad : app.color} isActive={step >= 1} />
          ))}
        </WireLayer>
        {BD_APPS.map((app, index) => {
          const isFact = index === 1;
          const isAppBroken = isBroken && !isFact;
          const column = isFact && isRenamed ? 'nro_documento' : 'dni';
          return (
            <Box key={app.name} label={app.name} color={isAppBroken ? C.bad : app.color} x="0" y={`${index * APP_GAP}vh`} w="40%" style={{ boxShadow: isAppBroken ? `0 0 1.2vw ${C.bad}` : 'none' }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={isAppBroken ? 'err' : column} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} style={{ fontFamily: C.mono, fontSize: '0.95vw', marginTop: '0.35vw', color: isAppBroken ? C.bad : C.dim }}>
                  {isAppBroken ? 'ERROR: column "dni" does not exist' : <>SELECT nombre, <span style={{ color: step >= 1 ? C.accent : C.dim }}>{column}</span> FROM clientes</>}
                </motion.div>
              </AnimatePresence>
            </Box>
          );
        })}
        <div style={{ position: 'absolute', left: '60%', top: `${TABLE_TOP}vh`, width: '30%', borderRadius: 10, overflow: 'hidden', border: `2px solid ${PALETTE.blue}`, background: 'rgb(8 12 24 / 0.6)' }}>
          <div style={{ height: `${ROW_H}vh`, display: 'flex', alignItems: 'center', padding: '0 1vw', background: PALETTE.blue, color: '#0f1626', fontWeight: 800, fontSize: '1.2vw' }}>tabla clientes</div>
          {COLUMNS.map((column) => {
            const isDni = column === 'dni';
            const text = isDni && isRenamed ? 'nro_documento' : column;
            return (
              <motion.div
                key={column}
                initial={false}
                animate={{ background: isDni && step >= 1 ? (isRenamed ? 'rgb(255 159 67 / 0.35)' : 'rgb(255 209 102 / 0.18)') : 'rgb(0 0 0 / 0)' }}
                style={{ height: `${ROW_H}vh`, display: 'flex', alignItems: 'center', padding: '0 1vw', fontFamily: C.mono, fontSize: '1.15vw', borderTop: `1px solid ${C.line}` }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={text} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} style={{ color: isDni && isRenamed ? PALETTE.orange : '#fff' }}>{text}</motion.span>
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
        <AnimatePresence>
          {isRenamed && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ position: 'absolute', left: '60%', top: `${TABLE_TOP + ROW_H * 5 + 2}vh`, width: '30%', fontFamily: C.mono, fontSize: '0.9vw', color: PALETTE.orange }}>
              ALTER TABLE clientes RENAME dni TO nro_documento; <span style={{ color: C.dim }}>-- lo pidió Facturación</span>
            </motion.div>
          )}
        </AnimatePresence>
      </Stage>
      {step <= 1 && <Note k={step === 0 ? 'TRES SISTEMAS' : 'ACOPLADOS AL MODELO'}>{step === 0 ? 'Ventas, Facturación y Logística leen la misma tabla clientes.' : 'Los tres dependen de la columna dni, aunque la tabla «sea» de uno solo.'}</Note>}
      {step === 2 && <Note k="UN CAMBIO LOCAL" color={PALETTE.orange}>Facturación renombra la columna y actualiza su consulta. Para ella, todo bien.</Note>}
      {step === 3 && <Note k="ROMPE A LOS DEMÁS" color={C.bad}>Ventas y Logística fallan sin haber cambiado una línea de código.</Note>}
      {step === 4 && <Note k="DIFÍCIL DE CAMBIAR" color={PALETTE.purple}>Cada cambio de esquema exige coordinar a todos los equipos y desplegar juntos.</Note>}
    </ThemedSlide>
  );
}
