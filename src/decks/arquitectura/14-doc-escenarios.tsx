import { motion } from 'motion/react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Diagram, type DEdge, type DNode } from './parts/doc';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: '4+1: la vista +1 (escenarios)',
  seccion: 'Documentar una arquitectura',
  steps: 4,
  transition: 'slide',
  notes: 'La vista +1 es representada por los casos de uso. Tiene la función de unir y relacionar las otras 4 vistas. Permite la trazabilidad de componentes, clases, equipos, paquetes, etc., para realizar cada caso de uso. Ejemplo de la filmina: el Vendedor realiza una venta, que incluye cobrarla (al contado, a crédito o con cheque); cobrar a crédito incluye autorizar el pago con tarjeta. Los elementos de la traza (clases, módulos, nodos) son ilustrativos.',
};

const W = 86;
const H = 34;
const UC = { w: 11.5, h: 7.2, kind: 'usecase' } as const;

const NODES: readonly DNode[] = [
  { id: 'vendedor', x: 4, y: 50, w: 6, h: 14, kind: 'actor', name: 'Vendedor' },
  { id: 'venta', x: 21, y: 50, ...UC, name: 'Realizar venta' },
  { id: 'imprimir', x: 40, y: 13, ...UC, name: 'Imprimir comprobante' },
  { id: 'cobrar', x: 42, y: 50, ...UC, name: 'Cobrar venta' },
  { id: 'cancelar', x: 40, y: 87, ...UC, name: 'Cancelar venta' },
  { id: 'contado', x: 64, y: 15, ...UC, name: 'Cobrar al contado' },
  { id: 'credito', x: 64, y: 50, ...UC, name: 'Cobrar a crédito' },
  { id: 'cheque', x: 64, y: 85, ...UC, name: 'Cobrar con cheque' },
  { id: 'autorizar', x: 88, y: 50, ...UC, name: 'Autorizar pago con tarjeta' },
];

const BASE_EDGES: readonly DEdge[] = [{ from: 'vendedor', to: 'venta', isDashed: false, head: 'none' }];
const MORE_EDGES: readonly DEdge[] = [
  { from: 'venta', to: 'imprimir', label: '«include»' },
  { from: 'venta', to: 'cobrar', label: '«include»' },
  { from: 'cancelar', to: 'venta', label: '«extend»' },
  { from: 'cobrar', to: 'contado', label: '«include»' },
  { from: 'cobrar', to: 'credito', label: '«include»' },
  { from: 'cobrar', to: 'cheque', label: '«include»' },
  { from: 'credito', to: 'autorizar', label: '«include»' },
];

const PATH = ['vendedor', 'venta', 'cobrar', 'credito', 'autorizar'];
const PATH_EDGES = ['vendedor>venta', 'venta>cobrar', 'cobrar>credito', 'credito>autorizar'];

const TRACE = [
  { view: 'Lógica', item: 'clases Venta, Pago, Tarjeta', color: PALETTE.blue },
  { view: 'Despliegue', item: 'módulo pagos.jar', color: PALETTE.red },
  { view: 'Procesos', item: 'actividad «cobrar a crédito»', color: PALETTE.green },
  { view: 'Física', item: 'nodo Servidor de pagos', color: PALETTE.purple },
] as const;

const BULLETS = [
  'La vista +1 se representa con los casos de uso.',
  'Une y relaciona las otras 4 vistas.',
  'Trazabilidad: qué componentes, clases, equipos y paquetes realizan cada caso de uso.',
] as const;

export default function DocEscenarios() {
  const step = useStep();
  const edges = step >= 2 ? [...BASE_EDGES, ...MORE_EDGES] : BASE_EDGES;
  const nodes = step >= 2 ? NODES : NODES.slice(0, 2);
  const isTracing = step >= 4;
  return (
    <ThemedSlide theme={THEME} kicker="Modelo 4+1 · la vista «+1»" title="Escenarios: los casos de uso" align="start">
      <div style={{ marginTop: '1.2vw', opacity: step >= 1 ? 1 : 0, transition: 'opacity 0.5s' }}>
        {step >= 1 && <Diagram width={W} height={H} nodes={nodes} edges={edges} focus={isTracing ? PATH : undefined} focusEdges={isTracing ? PATH_EDGES : undefined} />}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2vw', marginTop: '1.6vw', alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: '0.6vw' }}>
          {BULLETS.map((bullet, index) => (
            <Step key={bullet} at={index === 0 ? 1 : index + 2} effect="left" isDimmedWhenPast>
              <div style={{ fontSize: '1.3vw', lineHeight: 1.35, paddingLeft: '1vw', borderLeft: `4px solid ${PALETTE.orange}` }}>{bullet}</div>
            </Step>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6vw' }}>
          {TRACE.map((trace, index) => (
            <motion.div
              key={trace.view}
              initial={false}
              animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 12 }}
              transition={{ delay: index * 0.12 }}
              style={{ padding: '0.5vw 0.8vw', borderRadius: 8, border: `2px solid ${trace.color}`, background: C.panel }}
            >
              <div style={{ fontWeight: 800, fontSize: '1.05vw', color: trace.color }}>Vista {trace.view}</div>
              <motion.div initial={false} animate={{ opacity: isTracing ? 1 : 0 }} transition={{ delay: 0.3 + index * 0.15 }} style={{ fontFamily: C.mono, fontSize: '0.85vw', marginTop: '0.2vw', minHeight: '1.2vw' }}>
                {trace.item}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </ThemedSlide>
  );
}
