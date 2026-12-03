import { motion } from 'motion/react';
import type { CSSProperties } from 'react';
import { C, PALETTE } from './ui';

/** Clean Architecture layers, from the core outwards. Texts follow the class slides (pages 30–33). */
export const CLEAN_LAYERS = [
  {
    id: 'entidades',
    name: 'Entidades',
    en: 'Enterprise Business Rules',
    color: PALETTE.yellow,
    ring: ['Entities'],
    knows: [] as string[],
    items: [
      'Soportan las reglas de negocio: son críticas para la funcionalidad de la aplicación.',
      'Son independientes de cualquier otro elemento de la arquitectura.',
      'No conocen nada sobre las otras capas.',
    ],
  },
  {
    id: 'casos',
    name: 'Casos de uso',
    en: 'Application Business Rules',
    color: PALETTE.red,
    ring: ['Use cases'],
    knows: ['entidades'],
    items: [
      'Representan las acciones que un usuario puede realizar en la aplicación.',
      'Interactúan con las Entidades y dependen de ellas, pero no saben nada de las capas externas.',
      'No definen cómo se ve el sistema: describen las reglas de la interacción entre usuarios y Entidades.',
    ],
  },
  {
    id: 'adaptadores',
    name: 'Adaptadores de interfaz',
    en: 'Interface Adapters',
    color: PALETTE.teal,
    ring: ['Controllers', 'Presenters', 'Gateways'],
    knows: ['casos', 'entidades'],
    items: [
      'Son el puente entre el mundo exterior y los casos de uso y entidades.',
      'Traducen entre el Dominio y la Infraestructura.',
      'Acá viven los modelos, las vistas, los presentadores y las implementaciones de repositorios.',
    ],
  },
  {
    id: 'infra',
    name: 'Frameworks y drivers',
    en: 'Infraestructura',
    color: PALETTE.blue,
    ring: ['Web', 'UI', 'DB', 'Devices'],
    knows: ['adaptadores', 'casos', 'entidades'],
    items: [
      'Representa a los agentes externos.',
      'Componentes de entrada/salida: UI, base de datos, dispositivos, etc.',
      'Es la capa más volátil: lo que contiene es lo que más probablemente cambie.',
    ],
  },
] as const;

export type CleanLayerId = (typeof CLEAN_LAYERS)[number]['id'];

const RADII = [27, 49, 71, 94];
const CENTER = 100;

interface CleanCirclesProps {
  /** How many layers are drawn, from the core outwards (0–4). */
  visible?: number;
  /** Show the dependency-rule arrows pointing inwards. */
  showRule?: boolean;
  selected?: CleanLayerId | null;
  /** Layers drawn brighter (e.g. the ones the selected layer depends on). */
  highlighted?: readonly string[];
  onSelect?: (id: CleanLayerId) => void;
  style?: CSSProperties;
}

/** Concentric-circles diagram of Clean Architecture, drawn in SVG (viewBox 0 0 200 200). */
export function CleanCircles({ visible = 4, showRule = false, selected = null, highlighted = [], onSelect, style }: CleanCirclesProps) {
  const isInteractive = Boolean(onSelect);
  // Draw outer layers first so inner circles stay on top (and receive their own clicks).
  const order = [3, 2, 1, 0];
  return (
    <svg viewBox="-4 -4 208 208" style={{ display: 'block', overflow: 'visible', fontFamily: 'inherit', ...style }}>
      {RADII.map((radius) => (
        <circle key={`ghost-${radius}`} cx={CENTER} cy={CENTER} r={radius} fill="none" stroke={C.line} strokeWidth={0.5} strokeDasharray="2 2" />
      ))}
      {order.map((index) => {
        const layer = CLEAN_LAYERS[index];
        const isShown = index < visible;
        const isSelected = selected === layer.id;
        const isLit = selected === null || isSelected || highlighted.includes(layer.id);
        return (
          <motion.circle
            key={layer.id}
            cx={CENTER}
            cy={CENTER}
            r={RADII[index]}
            initial={false}
            animate={{ scale: isShown ? 1 : 0.4, opacity: isShown ? (isLit ? 1 : 0.35) : 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
            style={{ transformOrigin: '100px 100px', cursor: isInteractive ? 'pointer' : 'default' }}
            fill={`color-mix(in srgb, ${layer.color} ${isSelected ? 50 : 30}%, #0f1626)`}
            stroke={layer.color}
            strokeWidth={isSelected ? 1.6 : 0.8}
            onClick={(event) => { event.stopPropagation(); onSelect?.(layer.id); }}
          />
        );
      })}
      {CLEAN_LAYERS.map((layer, index) => {
        const isShown = index < visible;
        const inner = index === 0 ? 0 : RADII[index - 1];
        const mid = (RADII[index] + inner) / 2;
        const isCore = index === 0;
        return (
          <motion.g key={`t-${layer.id}`} initial={false} animate={{ opacity: isShown ? 1 : 0 }} transition={{ duration: 0.4, delay: isShown ? 0.25 : 0 }} style={{ pointerEvents: 'none' }}>
            <text x={CENTER} y={isCore ? CENTER - 1 : CENTER - mid + 2} textAnchor="middle" fill="#fff" fontSize={isCore ? 8.5 : 7.2} fontWeight={800}>
              {isCore ? 'Entidades' : layer.name === 'Adaptadores de interfaz' ? 'Adaptadores' : layer.name === 'Frameworks y drivers' ? 'Frameworks' : layer.name}
            </text>
            {isCore && <text x={CENTER} y={CENTER + 7} textAnchor="middle" fill={C.dim} fontSize={5.4}>Entities</text>}
            {!isCore && (
              <>
                <path id={`ring-${layer.id}`} d={`M ${CENTER - mid - 2} ${CENTER} A ${mid + 2} ${mid + 2} 0 0 0 ${CENTER + mid + 2} ${CENTER}`} fill="none" />
                <text fill="rgb(255 255 255 / 0.8)" fontSize={5.6} fontFamily={C.mono} letterSpacing={0.4}>
                  <textPath href={`#ring-${layer.id}`} startOffset="50%" textAnchor="middle">{layer.ring.join(' · ')}</textPath>
                </text>
              </>
            )}
          </motion.g>
        );
      })}
      {showRule && <DependencyArrows />}
    </svg>
  );
}

/** Arrows on the right-hand axis crossing each boundary towards the core, plus a pulse travelling inwards. */
function DependencyArrows() {
  const segments = [
    { from: 110, to: 94 },
    { from: 88, to: 72 },
    { from: 66, to: 50 },
    { from: 44, to: 28 },
  ];
  return (
    <g style={{ pointerEvents: 'none' }}>
      {segments.map((segment, index) => (
        <motion.g key={segment.from} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: index * 0.2 }}>
          <line x1={CENTER + segment.from} y1={CENTER} x2={CENTER + segment.to + 4} y2={CENTER} stroke={C.accent} strokeWidth={1.6} />
          <path d={`M ${CENTER + segment.to} ${CENTER} l 5 -3.2 v 6.4 z`} fill={C.accent} />
        </motion.g>
      ))}
      <motion.circle
        cy={CENTER}
        r={2.6}
        fill="#fff"
        initial={{ cx: CENTER + 112, opacity: 0 }}
        animate={{ cx: [CENTER + 112, CENTER + 30], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.4, ease: 'easeIn', delay: 0.8 }}
      />
    </g>
  );
}

/** Points of a flat-topped hexagon, as an SVG `points` string. */
export function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, index) => {
    const angle = (Math.PI / 3) * index;
    return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`;
  }).join(' ');
}

/** Point at `distance` from the centre in direction `degrees` (0 = right, 90 = down). */
export function polar(cx: number, cy: number, distance: number, degrees: number): [number, number] {
  const radians = (degrees * Math.PI) / 180;
  return [cx + distance * Math.cos(radians), cy + distance * Math.sin(radians)];
}

/** Arrowhead marker; reference it with `markerEnd="url(#<id>)"`. */
export function ArrowMarker({ id, color }: { id: string; color: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill={color} />
    </marker>
  );
}
