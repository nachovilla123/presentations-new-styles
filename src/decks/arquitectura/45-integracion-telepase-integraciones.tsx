import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Telepase: integraciones',
  seccion: 'Integración',
  steps: 5,
  transition: 'slide',
  notes: '¿Qué integraciones involucra el sistema de Telepase? 1) Sincronización Cabinas de Peaje <-> Unidad Central. 2) Unidad Central -> Gateway de Pago (generación de pagos). 3) Gateway de Pago -> Unidad Central (bajas por falta de pago). 4) Gateway de Pago <-> Tarjeta de Crédito. 5) Tarjeta de Crédito <-> Entidad Bancaria. Preguntar en cada paso si la integración conviene sincrónica o asincrónica.',
};

type NodeId = 'cabinas' | 'central' | 'gateway' | 'tarjeta' | 'banco';

/** Positions in vw (x) and vh (y) inside the stage. */
const NODES: Record<NodeId, { label: string; sub: string; x: number; y: number; color: string; from: number }> = {
  cabinas: { label: 'Cabinas de Peaje', sub: 'antena RFID', x: 0, y: 17, color: PALETTE.orange, from: 1 },
  central: { label: 'Unidad Central', sub: 'Telepase', x: 24, y: 17, color: C.accent, from: 0 },
  gateway: { label: 'Gateway de Pago', sub: 'externo', x: 48, y: 17, color: PALETTE.blue, from: 2 },
  tarjeta: { label: 'Tarjeta de Crédito', sub: 'externo', x: 72, y: 2, color: PALETTE.purple, from: 4 },
  banco: { label: 'Entidad Bancaria', sub: 'externo', x: 72, y: 33, color: PALETTE.green, from: 5 },
};

const W = 14;
const H = 10;

interface Edge {
  at: number;
  a: [number, number];
  b: [number, number];
  isBoth: boolean;
  label: string;
  labelAt: [number, number];
  text: string;
}

const EDGES: readonly Edge[] = [
  { at: 1, a: [14, 21], b: [24, 21], isBoth: true, label: 'sincronización', labelAt: [19, 14], text: 'Sincronización Cabinas de Peaje ⇄ Unidad Central' },
  { at: 2, a: [38, 19.5], b: [48, 19.5], isBoth: false, label: 'pagos', labelAt: [43, 14], text: 'Unidad Central → Gateway de Pago (generación de pagos)' },
  { at: 3, a: [48, 25], b: [38, 25], isBoth: false, label: 'bajas', labelAt: [43, 29], text: 'Gateway de Pago → Unidad Central (bajas por falta de pago)' },
  { at: 4, a: [62, 19], b: [72, 8], isBoth: true, label: '', labelAt: [0, 0], text: 'Gateway de Pago ⇄ Tarjeta de Crédito' },
  { at: 5, a: [79, 13], b: [79, 33], isBoth: true, label: '', labelAt: [0, 0], text: 'Tarjeta de Crédito ⇄ Entidad Bancaria' },
];

const pos = ([x, y]: [number, number]): [string, string] => [`${x}vw`, `${y}vh`];

export default function TelepaseIntegraciones() {
  const step = useStep();
  const tick = useTick(900, step);
  const current = EDGES.find((edge) => edge.at === step);
  const isBack = tick % 2 === 1;
  return (
    <ThemedSlide theme={THEME} kicker="Ejemplo: Telepase" title="¿Qué integraciones involucra?" align="start">
      <Stage height="45vh">
        <svg viewBox="0 0 88 45" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: 0, width: '88vw', height: '45vh', overflow: 'visible' }}>
          {EDGES.map((edge) => (
            <motion.line
              key={edge.at}
              x1={edge.a[0]} y1={edge.a[1]} x2={edge.b[0]} y2={edge.b[1]}
              stroke={edge.at === step ? C.accent : C.line}
              strokeWidth={edge.at === step ? 3 : 2}
              strokeDasharray="6 5"
              vectorEffect="non-scaling-stroke"
              initial={false}
              animate={{ opacity: step >= edge.at ? 1 : 0 }}
            />
          ))}
        </svg>
        {EDGES.filter((edge) => edge.label).map((edge) => (
          <motion.div key={edge.label} initial={false} animate={{ opacity: step >= edge.at ? 1 : 0 }}
            style={{ position: 'absolute', left: `${edge.labelAt[0]}vw`, top: `${edge.labelAt[1]}vh`, transform: 'translateX(-50%)', fontFamily: C.mono, fontSize: '0.85vw', color: edge.at === step ? C.accent : C.dim, whiteSpace: 'nowrap' }}>
            {edge.label}
          </motion.div>
        ))}
        {(Object.keys(NODES) as NodeId[]).map((id) => {
          const node = NODES[id];
          return (
            <motion.div key={id} initial={false} animate={{ opacity: step >= node.from ? 1 : 0 }} transition={{ duration: 0.4 }}>
              <Box label={node.label} sub={node.sub} x={`${node.x}vw`} y={`${node.y}vh`} w={`${W}vw`} h={`${H}vh`} color={node.color} />
            </motion.div>
          );
        })}
        {current && (!current.isBoth || !isBack) && <Packet key={`f${tick}`} from={pos(current.a)} to={pos(current.b)} duration={0.8} />}
        {current && current.isBoth && isBack && <Packet key={`b${tick}`} from={pos(current.b)} to={pos(current.a)} color={C.ok} duration={0.8} />}
      </Stage>
      <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        style={{ marginTop: '0.6vw', padding: '0.7vw 1.2vw', borderLeft: `4px solid ${C.accent}`, background: C.panel, borderRadius: '0 8px 8px 0', fontSize: '1.4vw', color: '#fff' }}>
        <span style={{ fontFamily: C.mono, fontSize: '1vw', color: C.accent, fontWeight: 700, marginRight: '0.8vw' }}>{current ? `INTEGRACIÓN ${current.at}/5` : 'EL SISTEMA'}</span>
        {current ? current.text : 'Partimos de la Unidad Central. ¿Con quién tiene que hablar?'}
      </motion.div>
    </ThemedSlide>
  );
}
