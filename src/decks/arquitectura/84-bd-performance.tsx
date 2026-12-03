import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { BD_APPS, DbCylinder } from './parts/bdkafka';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'BD compartida: performance',
  seccion: 'Integración',
  steps: 2,
  transition: 'slide',
  notes: 'Puede generar problemas de performance: todos los componentes comparten conexiones, CPU, disco y locks de la misma base. Una consulta pesada de un sistema (por ejemplo un reporte que bloquea la tabla de pedidos) degrada a todos los demás, aunque no tengan nada que ver con ese reporte. Escalar significa escalar la base de todos.',
};

const APPS = [...BD_APPS, { name: 'Reportes', color: PALETTE.red, stack: 'BI' }] as const;
const ROW = 11; // vh between apps

export default function BdPerformance() {
  const step = useStep();
  const tick = useTick(700, step);
  const isLocked = step >= 1;
  const waiting = isLocked ? Math.min(3 * Math.floor(tick / 2) + 3, 40) : 0;
  const latency = (index: number) => (isLocked ? Math.min(150 + tick * 260 + index * 90, 4800) : 18 + ((tick + index * 3) % 5) * 4);
  return (
    <ThemedSlide theme={THEME} kicker="Problema 1" title="Un recurso para todos" align="start">
      <Stage height="44vh">
        {APPS.map((app, index) => {
          const isReport = index === 3;
          return (
            <motion.div key={app.name} initial={false} animate={{ opacity: isReport && !isLocked ? 0 : 1, x: isReport && !isLocked ? -30 : 0 }} style={{ position: 'absolute', left: 0, top: `${index * ROW}vh`, width: '20%' }}>
              <Box label={app.name} sub={isReport ? 'SELECT … 3 años de pedidos' : 'consultas cortas'} color={app.color} w="100%" />
            </motion.div>
          );
        })}
        {APPS.slice(0, 3).map((app, index) => (
          <Packet key={`${tick}-${app.name}`} from={['21%', `${index * ROW + 4}vh`]} to={isLocked ? ['38%', '21vh'] : ['52%', '21vh']} color={app.color} duration={0.6} />
        ))}
        {isLocked && tick % 4 === 0 && <Packet key={`rep-${tick}`} from={['21%', `${3 * ROW + 4}vh`]} to={['52%', '21vh']} color={PALETTE.red} label="⚙" duration={0.6} />}
        <div style={{ position: 'absolute', left: '44%', top: '6vh' }}>
          <DbCylinder label={isLocked ? '🔒 pedidos' : 'BD central'} sub={isLocked ? 'lock del reporte' : 'OK'} color={isLocked ? PALETTE.red : PALETTE.blue} width="13vw" glow={isLocked ? 0.8 : 0} />
        </div>
        <motion.div initial={false} animate={{ opacity: isLocked ? 1 : 0 }} style={{ position: 'absolute', left: '30%', top: '30vh', fontFamily: C.mono, fontSize: '1vw', color: PALETTE.orange, textAlign: 'center', width: '14%' }}>
          en espera<br /><span style={{ fontSize: '2vw', fontWeight: 800 }}>{waiting}</span>
        </motion.div>
        <div style={{ position: 'absolute', right: 0, top: '2vh', width: '27%', display: 'grid', gap: '1.4vh' }}>
          <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>latencia por consulta</div>
          {APPS.slice(0, 3).map((app, index) => {
            const value = latency(index);
            return (
              <div key={app.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: C.mono, fontSize: '1vw' }}>
                  <span style={{ color: app.color }}>{app.name}</span>
                  <span style={{ color: value > 1000 ? C.bad : C.ok }}>{value >= 1000 ? `${(value / 1000).toFixed(1)} s` : `${value} ms`}</span>
                </div>
                <div style={{ height: '0.8vw', background: C.panel, borderRadius: 4, marginTop: '0.3vw' }}>
                  <div style={{ width: `${Math.min(100, value / 48)}%`, minWidth: '2%', height: '100%', background: value > 1000 ? C.bad : C.ok, borderRadius: 4, transition: 'width 0.6s' }} />
                </div>
              </div>
            );
          })}
        </div>
      </Stage>
      {step === 0 && <Note k="NORMAL">Tres sistemas, consultas cortas: la base responde en milisegundos.</Note>}
      {step === 1 && <Note k="UN REPORTE PESADO" color={C.bad}>Reportes bloquea <span style={{ fontFamily: C.mono }}>pedidos</span> y frena a todos, aunque no tengan nada que ver.</Note>}
      {step === 2 && <Note k="CUELLO DE BOTELLA" color={PALETTE.orange}>Conexiones, CPU y locks son compartidos: escalar un sistema es escalar la base de todos.</Note>}
    </ThemedSlide>
  );
}
