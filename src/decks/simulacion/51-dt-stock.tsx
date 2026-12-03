import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Modelo de stock',
  seccion: 'Δt constante',
  steps: 3,
  transition: 'slide',
  notes: 'Δt = 1 día. Venta diaria = evento propio del Δt. Emisión de pedido = comprometido para Δt futuro (escribe FLL en la TEF). Llegada de pedido = comprometido en Δt anterior (lee FLL).',
};

const DAYS = 18;
const SALES = [6, 9, 4, 8, 7, 10, 5, 6, 9, 7, 4, 8, 6, 9, 5, 7, 8, 6];
const START = 40;
const PR = 20; // punto de reposición
const Q = 35; // cantidad pedida
const LEAD = 3; // demora en días

interface Day { t: number; stock: number; sale: number; isOrder: boolean; isArrival: boolean; fll: number | null }

const HISTORY: Day[] = [];
{
  let stock = START;
  let fll: number | null = null;
  for (let t = 1; t <= DAYS; t += 1) {
    let isArrival = false;
    if (fll === t) { stock += Q; fll = null; isArrival = true; }
    const sale = Math.min(stock, SALES[t - 1]);
    stock -= sale;
    let isOrder = false;
    if (stock <= PR && fll === null) { fll = t + LEAD; isOrder = true; }
    HISTORY.push({ t, stock, sale, isOrder, isArrival, fll });
  }
}
const MAX_STOCK = 60;

const NOTES = [
  ['Δt = 1 DÍA', 'Cada vuelta del bucle es un día entero: se ve la «foto» del día, no cada venta. T = T + Δt.'],
  ['PROPIO DEL Δt', 'La venta diaria ocurre en el Δt actual, sale de los datos (fdp de demanda diaria) y modifica el estado STOCK.'],
  ['COMPROMETIDO A FUTURO', 'Si STOCK ≤ PR y no hay pedido en camino, emito un pedido: anoto en la TEF FLL = T + demora. Es el único que toca la TEF.'],
  ['COMPROMETIDO EN EL PASADO', 'Cuando T = FLL llega la mercadería que se pidió antes: STOCK += Q y FLL = HV. Siempre van de a pares con el anterior.'],
] as const;

export default function DtStock() {
  const step = useStep();
  const day = useTick(800) % (DAYS + 3);
  const visible = HISTORY.slice(0, Math.min(day, DAYS));
  const today = visible[visible.length - 1];

  return (
    <ThemedSlide theme={THEME} kicker="Ejemplo: modelo de stock" title="Un día por vuelta" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '2vw', marginTop: '1.4vw' }}>
        <div style={{ position: 'relative', height: '17vw', display: 'flex', alignItems: 'flex-end', gap: '0.35vw', borderBottom: `1px solid ${C.line}` }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: `${(PR / MAX_STOCK) * 100}%`, borderTop: `2px dashed ${P.exit}` }}>
            <span style={{ position: 'absolute', right: 0, top: '-1.4vw', fontFamily: C.mono, fontSize: '0.85vw', color: P.exit }}>PR = {PR}</span>
          </div>
          {Array.from({ length: DAYS }).map((_, index) => {
            const entry = visible[index];
            return (
              <div key={index} style={{ position: 'relative', flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end' }}>
                <motion.div animate={{ height: entry ? `${(entry.stock / MAX_STOCK) * 100}%` : '0%' }} transition={{ duration: 0.35 }} style={{ width: '100%', background: entry?.isArrival && step >= 3 ? P.state : P.arrival, borderRadius: '3px 3px 0 0', opacity: entry === today ? 1 : 0.6 }} />
                {entry?.isOrder && step >= 2 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', fontSize: '1vw' }}>📝</motion.span>}
                {entry?.isArrival && step >= 3 && <motion.span initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ position: 'absolute', top: '1.4vw', left: '50%', transform: 'translateX(-50%)', fontSize: '1vw' }}>🚚</motion.span>}
              </div>
            );
          })}
        </div>
        <div style={{ fontFamily: C.mono, fontSize: '1.1vw', lineHeight: 1.75 }}>
          <div style={{ color: P.clock }}>T = {today?.t ?? 0} {today ? 'días' : ''}</div>
          <motion.div animate={{ opacity: step >= 1 ? 1 : 0.25 }} style={{ color: P.result }}>venta diaria: {today?.sale ?? '—'}</motion.div>
          <div style={{ color: P.arrival }}>STOCK = {today?.stock ?? START}</div>
          <motion.div animate={{ opacity: step >= 2 ? 1 : 0.25 }} style={{ color: P.control }}>TEF · FLL = {today?.fll ?? 'HV'}</motion.div>
          <motion.div animate={{ opacity: step >= 2 ? 1 : 0.25 }} style={{ color: C.dim, fontSize: '0.95vw' }}>{today?.isOrder ? `📝 pedido de ${Q} → llega en T = ${today.fll}` : today?.isArrival ? `🚚 llegó el pedido: +${Q}` : '·'}</motion.div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: C.mono, fontSize: '0.8vw', color: C.dim, width: '61%', marginTop: '0.3vw' }}>
        <span>día 1</span><span>día {DAYS}</span>
      </div>
      <Note k={NOTES[step][0]} color={[P.clock, P.result, P.control, P.state][step]}>{NOTES[step][1]}</Note>
    </ThemedSlide>
  );
}
