import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Diagrama de bloques',
  seccion: 'Simulación dinámica',
  steps: 3,
  transition: 'slide',
  notes: 'El mismo modelo de stock de Δt, ahora como diagrama de bloques. No hay diagrama de flujo: el software arma el sistema de ecuaciones.',
};

/** Little stock cycle: sells every tick, refills every 6 ticks. */
function level(tick: number): { stock: number; isIn: boolean } {
  const phase = tick % 8;
  return { stock: phase === 7 ? 85 : 85 - phase * 10, isIn: phase === 7 };
}

function Cloud({ x, y }: { x: number; y: number }) {
  return <text x={x} y={y} fontSize={9} textAnchor="middle" dominantBaseline="middle">☁️</text>;
}

function Valve({ x, y, label, isOpen, color }: { x: number; y: number; label: string; isOpen: boolean; color: string }) {
  return (
    <g>
      <motion.circle cx={x} cy={y} r={3.2} animate={{ fill: isOpen ? color : '#1b1442' }} stroke={color} strokeWidth={0.6} />
      <motion.line x1={x} y1={y - 3.2} x2={x} y2={y - 7} stroke={color} strokeWidth={0.8} />
      <motion.rect x={x - 3} y={y - 8.5} width={6} height={1.6} rx={0.6} fill={color} animate={{ rotate: isOpen ? 90 : 0 }} style={{ transformOrigin: `${x}px ${y - 7.7}px` }} />
      <text x={x} y={y + 7} fontSize={2.8} fill="#fff" textAnchor="middle" fontFamily="IBM Plex Mono">{label}</text>
    </g>
  );
}

function Flow({ x1, x2, y, isOn, color, tick }: { x1: number; x2: number; y: number; isOn: boolean; color: string; tick: number }) {
  return (
    <g>
      <line x1={x1} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={2.2} opacity={0.35} />
      {isOn && [0, 1, 2].map((index) => (
        <motion.circle key={`${tick}-${index}`} r={0.9} cy={y} fill={color} initial={{ cx: x1, opacity: 0 }} animate={{ cx: x2, opacity: [0, 1, 1, 0] }} transition={{ duration: 0.8, delay: index * 0.22 }} />
      ))}
    </g>
  );
}

function Converter({ x, y, label, color = P.control }: { x: number; y: number; label: string; color?: string }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <circle cx={x} cy={y} r={3.4} fill="#1b1442" stroke={color} strokeWidth={0.6} />
      <text x={x} y={y - 5} fontSize={2.6} fill={color} textAnchor="middle" fontFamily="IBM Plex Mono">{label}</text>
    </motion.g>
  );
}

function Connector({ d }: { d: string }) {
  return <motion.path d={d} fill="none" stroke={P.result} strokeWidth={0.45} strokeDasharray="1.2 0.8" markerEnd="url(#arrow)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />;
}

const NOTES = [
  ['STOCK', 'Variable de almacenamiento: define una ecuación diferencial. Todo lo que requiere valor inicial lo es (estado, acumuladores, FLL).'],
  ['FLUJOS', 'Variables de flujo con su «canilla»: llevan cosas hacia o desde el almacenamiento. La nube es un origen/sumidero infinito.'],
  ['CONECTORES', 'Las flechas punteadas no llevan flujo: dicen quién interviene en la ecuación de quién. Una constante nunca se conecta directo al stock.'],
  ['ECUACIONES', 'El software arma el SED y lo resuelve con Euler o Runge-Kutta. Nosotros completamos los valores iniciales.'],
] as const;

export default function Bloques() {
  const step = useStep();
  const tick = useTick(900);
  const { stock, isIn } = level(tick);
  const showFlows = step >= 1;
  const showLinks = step >= 2;

  return (
    <ThemedSlide theme={THEME} kicker="Stella · modelo de stock" title="Stocks, flujos y conectores" align="start">
      <svg viewBox="0 0 160 62" style={{ width: '100%', height: '25vw', marginTop: '0.6vw', overflow: 'visible' }}>
        <defs>
          <marker id="arrow" viewBox="0 0 6 6" refX={5} refY={3} markerWidth={4} markerHeight={4} orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={P.result} />
          </marker>
        </defs>
        {showFlows && (
          <>
            <Cloud x={10} y={34} />
            <Flow x1={15} x2={60} y={34} isOn={isIn} color={P.arrival} tick={tick} />
            <Valve x={38} y={34} label="Llegada pedido" isOpen={isIn} color={P.arrival} />
            <Flow x1={100} x2={145} y={34} isOn={!isIn} color={P.exit} tick={tick} />
            <Valve x={122} y={34} label="Venta diaria" isOpen={!isIn} color={P.exit} />
            <Cloud x={150} y={34} />
          </>
        )}
        <rect x={60} y={20} width={40} height={28} rx={2} fill="rgb(255 255 255 / 0.06)" stroke={P.state} strokeWidth={0.8} />
        <motion.rect x={60.6} width={38.8} rx={1.4} animate={{ y: 47.4 - (stock / 100) * 26.8, height: (stock / 100) * 26.8 }} transition={{ type: 'spring', stiffness: 90, damping: 15 }} fill={P.state} opacity={0.4} />
        <text x={80} y={30} fontSize={4} fill="#fff" textAnchor="middle" fontWeight={700}>STOCK</text>
        <text x={80} y={37} fontSize={3} fill={P.state} textAnchor="middle" fontFamily="IBM Plex Mono">{stock}</text>
        {showLinks && (
          <>
            <Converter x={122} y={8} label="Demanda (fdp)" />
            <Connector d="M122,11.6 L122,24" />
            <rect x={30} y={4} width={16} height={7} rx={1} fill="#1b1442" stroke={P.state} strokeWidth={0.5} />
            <text x={38} y={8.8} fontSize={2.8} fill={P.state} textAnchor="middle" fontFamily="IBM Plex Mono">FLL</text>
            <Connector d="M38,11 L38,24" />
            <Converter x={80} y={6} label="PR" />
            <Connector d="M76.6,6 Q60,6 46.3,7.5" />
            <Connector d="M70,20 Q58,14 46.5,9.5" />
            <Connector d="M100,26 Q112,20 118.6,30" />
          </>
        )}
      </svg>
      {step >= 3 && (
        <Formula color={P.state} style={{ fontSize: '1.2vw' }}>
          STOCK(t) = STOCK(t − dt) + (LLEGADA_PEDIDO − VENTA_DIARIA) · dt · INIT STOCK = 40
        </Formula>
      )}
      <Note k={NOTES[step][0]} color={[P.state, P.arrival, P.result, P.state][step]}>{NOTES[step][1]}</Note>
    </ThemedSlide>
  );
}
