import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, PALETTE, Stage, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Mecanismos de integración',
  seccion: 'Integración',
  steps: 3,
  transition: 'slide',
  notes: 'Algunos mecanismos de integración: servicios (API REST, GraphQL, gRPC, SOAP), cola de mensajes y base de datos (compartida). Es el mapa del resto del bloque: empezamos por los servicios (Web Service, API, SOAP y REST) y después seguimos con las demás ramas.',
};

interface Node { id: string; label: string; sub: string; x: number; y: number; at: number; color: string; parent?: string }

const NODES: readonly Node[] = [
  { id: 'root', label: 'Mecanismos de integración', sub: '', x: 0, y: 17, at: 0, color: C.accent },
  { id: 'servicio', label: 'Servicio', sub: 'API / Web Service', x: 24, y: 5, at: 1, color: PALETTE.blue, parent: 'root' },
  { id: 'cola', label: 'Cola de Mensajes', sub: 'asincrónica', x: 24, y: 18, at: 1, color: PALETTE.green, parent: 'root' },
  { id: 'bd', label: 'Base de datos', sub: 'compartida', x: 24, y: 31, at: 1, color: PALETTE.orange, parent: 'root' },
  { id: 'rest', label: 'API REST', sub: 'recursos + HTTP', x: 52, y: 0, at: 2, color: PALETTE.blue, parent: 'servicio' },
  { id: 'graphql', label: 'GraphQL', sub: 'consultas a medida', x: 52, y: 10.5, at: 2, color: PALETTE.pink, parent: 'servicio' },
  { id: 'grpc', label: 'gRPC', sub: 'RPC remoto', x: 52, y: 21, at: 2, color: PALETTE.purple, parent: 'servicio' },
  { id: 'soap', label: 'SOAP', sub: 'mensajes XML', x: 52, y: 31.5, at: 2, color: PALETTE.teal, parent: 'servicio' },
];

const W = 15;
const H = 8.5;
const NOW = new Set(['root', 'servicio', 'rest', 'soap']);

export default function IntegracionMecanismos() {
  const step = useStep();
  const byId = new Map(NODES.map((node) => [node.id, node]));
  return (
    <ThemedSlide theme={THEME} kicker="El mapa del bloque" title="Algunos mecanismos de integración" align="start">
      <Stage height="42vh">
        <svg viewBox="0 0 88 42" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: 0, width: '88vw', height: '42vh', overflow: 'visible' }}>
          {NODES.filter((node) => node.parent).map((node) => {
            const parent = byId.get(node.parent as string) as Node;
            const x1 = parent.x + W;
            const y1 = parent.y + H / 2;
            const x2 = node.x;
            const y2 = node.y + H / 2;
            const mid = (x1 + x2) / 2;
            return (
              <motion.path
                key={node.id}
                d={`M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={step >= 3 && NOW.has(node.id) ? C.accent : C.line}
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ pathLength: step >= node.at ? 1 : 0, opacity: step >= node.at ? 1 : 0 }}
                transition={{ duration: 0.7 }}
              />
            );
          })}
        </svg>
        {NODES.map((node) => (
          <motion.div key={node.id} initial={false} animate={{ opacity: step >= node.at ? (step >= 3 && !NOW.has(node.id) ? 0.4 : 1) : 0 }} transition={{ duration: 0.45, delay: step === node.at ? 0.3 : 0 }}>
            <Box label={node.label} sub={node.sub || undefined} x={`${node.x}vw`} y={`${node.y}vh`} w={`${W}vw`} h={`${H}vh`} color={node.color} />
          </motion.div>
        ))}
      </Stage>
      <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 10 }}>
        <Note k="AHORA">Arrancamos por los servicios: Web Service, API, <b>SOAP</b> y <b>REST</b>. Las otras ramas vienen después.</Note>
      </motion.div>
    </ThemedSlide>
  );
}
