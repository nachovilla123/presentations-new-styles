import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'El algoritmo', seccion: 'Evento a evento', steps: 2, transition: 'slide' };

interface Line { text: string; indent: number; color?: string; branch?: 'L' | 'S' }

const LINES: readonly Line[] = [
  { text: 'T = 0 · NS = 0 · TPLL = 1ª llegada · TPS = HV', indent: 0, color: C.dim },
  { text: '¿TPLL ≤ TPS ?   (empate → gana la llegada)', indent: 0, color: C.accent },
  { text: 'LLEGADA: T = TPLL', indent: 1, color: P.arrival, branch: 'L' },
  { text: 'sorteo IA · TPLL = T + IA        ← EFNC', indent: 2, branch: 'L' },
  { text: 'NS = NS + 1                      ← estado', indent: 2, branch: 'L' },
  { text: 'si NS = 1: sorteo TA · TPS = T + TA  ← EFC', indent: 2, branch: 'L' },
  { text: 'SALIDA: T = TPS', indent: 1, color: P.exit, branch: 'S' },
  { text: 'NS = NS − 1                      ← estado', indent: 2, branch: 'S' },
  { text: 'si NS ≥ 1: sorteo TA · TPS = T + TA  ← EFC', indent: 2, branch: 'S' },
  { text: 'si no: TPS = HV', indent: 2, branch: 'S' },
  { text: '¿T < TF ?  sí → volver   ·   no → vaciamiento y resultados', indent: 0, color: P.state },
];

/** Line indexes executed in one loop of each branch. */
const PATH_L = [1, 2, 3, 4, 5, 10];
const PATH_S = [1, 6, 7, 8, 9, 10];

const STEPS_7 = ['Condiciones iniciales', 'Determinar el instante T del próximo evento', 'Determinar el tipo de evento', 'Avanzar el tiempo hasta T', 'Eventos futuros no condicionados', 'Actualizar el estado', 'Eventos futuros condicionados'];

export default function Algoritmo() {
  const step = useStep();
  const tick = useTick(650);
  const path = [...PATH_L, ...PATH_S];
  const current = path[tick % path.length];
  const branch = tick % path.length < PATH_L.length ? 'L' : 'S';

  return (
    <ThemedSlide theme={THEME} kicker="Diagrama de flujo, en texto" title="Una vuelta del bucle" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2vw', marginTop: '1.2vw' }}>
        <div style={{ fontFamily: C.mono, fontSize: '1.15vw', lineHeight: 1.55 }}>
          {LINES.map((line, index) => {
            const isActive = index === current;
            const isOtherBranch = line.branch !== undefined && line.branch !== branch;
            return (
              <motion.div
                key={line.text}
                animate={{ opacity: isOtherBranch ? 0.25 : isActive ? 1 : 0.7, x: isActive ? 10 : 0, background: isActive ? 'rgb(255 255 255 / 0.1)' : 'rgb(255 255 255 / 0)' }}
                transition={{ duration: 0.25 }}
                style={{ paddingLeft: `${line.indent * 2 + 0.6}vw`, borderLeft: `3px solid ${isActive ? (branch === 'L' ? P.arrival : P.exit) : 'transparent'}`, borderRadius: 4, color: line.color ?? '#fff', whiteSpace: 'pre' }}
              >
                {line.text}
              </motion.div>
            );
          })}
        </div>
        <motion.div animate={{ opacity: step >= 1 ? 1 : 0.15 }}>
          <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim, marginBottom: '0.5vw' }}>LOS 7 PASOS DE LA METODOLOGÍA</div>
          {STEPS_7.map((name, index) => (
            <div key={name} style={{ display: 'flex', gap: '0.6vw', alignItems: 'baseline', fontSize: '1.08vw', marginBottom: '0.35vw' }}>
              <span style={{ fontFamily: C.mono, color: C.accent, fontWeight: 700 }}>{index + 1}</span>{name}
            </div>
          ))}
          <div style={{ display: 'flex', gap: '0.6vw', alignItems: 'baseline', fontSize: '1.08vw' }}><span style={{ fontFamily: C.mono, color: P.state, fontWeight: 700 }}>8</span>Cálculo e impresión de resultados</div>
        </motion.div>
      </div>
      {step >= 2 ? (
        <Note k="ORDEN" color={C.accent}>Primero los EFNC, después el estado, después los EFC: la condición de los EFC mira el NS ya actualizado.</Note>
      ) : (
        <Note k={branch === 'L' ? 'LLEGADA' : 'SALIDA'} color={branch === 'L' ? P.arrival : P.exit}>
          {branch === 'L' ? 'TPLL ≤ TPS: llega alguien. Siempre se agenda la próxima llegada; la salida, solo si el puesto estaba libre.' : 'TPS < TPLL: se va alguien. Si queda gente, el siguiente pasa y se sortea su TA.'}
        </Note>
      )}
    </ThemedSlide>
  );
}
