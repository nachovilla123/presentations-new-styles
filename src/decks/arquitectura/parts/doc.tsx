import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { C, PALETTE } from './ui';

/** Helpers for the "Documentar una arquitectura" section (4+1 and C4 diagrams). */

/** Solid background for diagram nodes so wires don't show through. */
export const NODE_BG = '#18213a';

export const C4_COLORS = {
  person: '#5aa9ff',
  system: PALETTE.yellow,
  container: PALETTE.blue,
  component: '#9bd7ff',
  external: '#9aa3b5',
  code: PALETTE.teal,
} as const;

export type NodeKind = 'person' | 'system' | 'external' | 'container' | 'db' | 'mobile' | 'browser' | 'component' | 'class' | 'usecase' | 'actor';

export interface DNode {
  id: string;
  /** Centre, in % of the diagram. */
  x: number;
  y: number;
  /** Size: width in vw, height in vh. */
  w: number;
  h: number;
  kind: NodeKind;
  name: string;
  tech?: string;
  desc?: string;
  color?: string;
}

export interface DEdge {
  from: string;
  to: string;
  label?: string;
  isDashed?: boolean;
  head?: 'arrow' | 'triangle' | 'none';
  color?: string;
  /** Label position along the edge (0..1). */
  labelAt?: number;
}

export interface DBoundary {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  color?: string;
}

interface DiagramProps {
  /** Diagram size: width in vw, height in vh. */
  width: number;
  height: number;
  nodes: readonly DNode[];
  edges?: readonly DEdge[];
  boundaries?: readonly DBoundary[];
  /** Ids drawn highlighted; when set, the rest are dimmed. */
  focus?: readonly string[];
  /** Edges ("from>to") drawn highlighted. */
  focusEdges?: readonly string[];
  /** Small font scale for dense diagrams. */
  scale?: number;
  children?: ReactNode;
  style?: CSSProperties;
}

const VH_TO_VW = 9 / 16;

function nodeColor(node: DNode): string {
  if (node.color) return node.color;
  switch (node.kind) {
    case 'person':
    case 'actor':
      return C4_COLORS.person;
    case 'system':
      return C4_COLORS.system;
    case 'external':
      return C4_COLORS.external;
    case 'component':
      return C4_COLORS.component;
    case 'class':
      return C4_COLORS.code;
    case 'usecase':
      return PALETTE.orange;
    default:
      return C4_COLORS.container;
  }
}

/** Point on the border of `node` along the line towards (tx, ty). All in vw units. */
function clip(cx: number, cy: number, hw: number, hh: number, tx: number, ty: number, isEllipse: boolean): [number, number] {
  const dx = tx - cx;
  const dy = ty - cy;
  if (dx === 0 && dy === 0) return [cx, cy];
  const t = isEllipse ? 1 / Math.sqrt((dx * dx) / (hw * hw) + (dy * dy) / (hh * hh)) : Math.min(dx === 0 ? Infinity : hw / Math.abs(dx), dy === 0 ? Infinity : hh / Math.abs(dy));
  return [cx + dx * t, cy + dy * t];
}

/** Box-and-arrow diagram in vw units, with edges clipped to node borders. */
export function Diagram({ width, height, nodes, edges = [], boundaries = [], focus, focusEdges, scale = 1, children, style }: DiagramProps) {
  const H = height * VH_TO_VW;
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const geometry = (node: DNode) => {
    const extraTop = node.kind === 'person' ? 2.2 : 0;
    return { cx: (node.x / 100) * width, cy: (node.y / 100) * H - extraTop / 2, hw: node.w / 2 + 0.25, hh: (node.h * VH_TO_VW) / 2 + extraTop / 2 + 0.25 };
  };
  const hasFocus = focus !== undefined && focus.length > 0;
  return (
    <div style={{ position: 'relative', width: `${width}vw`, height: `${height}vh`, ...style }}>
      {boundaries.map((b) => (
        <div key={b.label} style={{ position: 'absolute', left: `${b.x1}%`, top: `${b.y1}%`, width: `${b.x2 - b.x1}%`, height: `${b.y2 - b.y1}%`, border: `2px dashed ${b.color ?? C.line}`, borderRadius: 10, boxSizing: 'border-box' }}>
          <span style={{ position: 'absolute', left: '0.6vw', bottom: '0.3vw', fontFamily: C.mono, fontSize: `${0.75 * scale}vw`, color: b.color ?? C.dim }}>{b.label}</span>
        </div>
      ))}
      <svg viewBox={`0 0 ${width} ${H}`} preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <marker id="doc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse" markerUnits="strokeWidth">
            <path d="M0,0 L10,5 L0,10 z" fill="rgb(255 255 255 / 0.75)" />
          </marker>
          <marker id="doc-triangle" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L10,5 L0,10 z" fill={NODE_BG} stroke="rgb(255 255 255 / 0.75)" strokeWidth="1.2" />
          </marker>
        </defs>
        {edges.map((edge) => {
          const a = byId.get(edge.from);
          const b = byId.get(edge.to);
          if (!a || !b) return null;
          const ga = geometry(a);
          const gb = geometry(b);
          const [x1, y1] = clip(ga.cx, ga.cy, ga.hw, ga.hh, gb.cx, gb.cy, a.kind === 'usecase');
          const [x2, y2] = clip(gb.cx, gb.cy, gb.hw, gb.hh, ga.cx, ga.cy, b.kind === 'usecase');
          const key = `${edge.from}>${edge.to}`;
          const isHot = focusEdges?.includes(key);
          const isDim = hasFocus && !isHot && !(focus?.includes(edge.from) && focus?.includes(edge.to));
          const head = edge.head ?? 'arrow';
          return (
            <motion.path
              key={key}
              d={`M${x1},${y1} L${x2},${y2}`}
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: isDim ? 0.25 : 1, stroke: isHot ? C.accent : edge.color ?? 'rgb(255 255 255 / 0.6)' }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              strokeWidth={isHot ? 0.2 : 0.13}
              strokeDasharray={edge.isDashed === false ? undefined : '0.6 0.4'}
              markerEnd={head === 'none' ? undefined : `url(#doc-${head})`}
            />
          );
        })}
      </svg>
      {edges.map((edge) => {
        if (!edge.label) return null;
        const a = byId.get(edge.from);
        const b = byId.get(edge.to);
        if (!a || !b) return null;
        const t = edge.labelAt ?? 0.5;
        const isDim = hasFocus && !focusEdges?.includes(`${edge.from}>${edge.to}`);
        return (
          <motion.span
            key={`label-${edge.from}>${edge.to}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: isDim ? 0.3 : 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ position: 'absolute', left: `${a.x + (b.x - a.x) * t}%`, top: `${a.y + (b.y - a.y) * t}%`, transform: 'translate(-50%, -50%)', fontFamily: C.mono, fontSize: `${0.8 * scale}vw`, lineHeight: 1.15, color: 'rgb(255 255 255 / 0.75)', background: NODE_BG, padding: '0.1vw 0.35vw', borderRadius: 4, whiteSpace: 'nowrap', zIndex: 1, textAlign: 'center' }}
          >
            {edge.label}
          </motion.span>
        );
      })}
      {nodes.map((node) => (
        <DiagramNode key={node.id} node={node} isDim={hasFocus && !focus?.includes(node.id)} isHot={hasFocus && focus?.includes(node.id)} scale={scale} />
      ))}
      {children}
    </div>
  );
}

/** One C4 / UML element, absolutely centred on (x, y). */
export function DiagramNode({ node, isDim, isHot, scale = 1, isStatic }: { node: DNode; isDim?: boolean; isHot?: boolean; scale?: number; isStatic?: boolean }) {
  const color = nodeColor(node);
  const base: CSSProperties = {
    position: isStatic ? 'relative' : 'absolute',
    left: isStatic ? undefined : `${node.x}%`,
    top: isStatic ? undefined : `${node.y}%`,
    width: `${node.w}vw`,
    height: `${node.h}vh`,
    marginLeft: isStatic ? undefined : `${-node.w / 2}vw`,
    marginTop: isStatic ? undefined : `${-node.h / 2}vh`,
    boxSizing: 'border-box',
    zIndex: 2,
  };
  const glow = isHot ? `0 0 1.4vw ${color}` : 'none';
  const animate = { opacity: isDim ? 0.32 : 1, scale: isHot ? 1.04 : 1 };

  if (node.kind === 'actor') {
    return (
      <motion.div initial={false} animate={animate} style={{ ...base, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color }}>
        <svg viewBox="0 0 20 32" style={{ height: '70%' }}>
          <circle cx="10" cy="5" r="4" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M10 9 V21 M2 13 H18 M10 21 L3 31 M10 21 L17 31" stroke={color} strokeWidth="1.5" fill="none" />
        </svg>
        <span style={{ fontSize: `${0.9 * scale}vw`, fontWeight: 700 }}>{node.name}</span>
      </motion.div>
    );
  }

  if (node.kind === 'usecase') {
    return (
      <motion.div initial={false} animate={animate} style={{ ...base, borderRadius: '50%', border: `2px solid ${color}`, background: isHot ? `color-mix(in srgb, ${color} 30%, ${NODE_BG})` : NODE_BG, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '0 1vw', fontSize: `${0.92 * scale}vw`, fontWeight: 600, lineHeight: 1.15, boxShadow: glow, transition: 'background 0.4s' }}>
        {node.name}
      </motion.div>
    );
  }

  if (node.kind === 'class') {
    return (
      <motion.div initial={false} animate={animate} style={{ ...base, border: `1.5px solid ${color}`, background: NODE_BG, display: 'flex', flexDirection: 'column', boxShadow: glow, fontFamily: C.mono }}>
        <div style={{ padding: '0.25vw 0.4vw', fontSize: `${0.72 * scale}vw`, fontWeight: 700, color, textAlign: 'center', borderBottom: `1px solid ${color}`, lineHeight: 1.15, fontStyle: node.tech === 'abstract' ? 'italic' : undefined }}>
          {node.tech && node.tech !== 'abstract' && <div style={{ fontWeight: 400, color: C.dim, fontSize: `${0.62 * scale}vw` }}>«{node.tech}»</div>}
          {node.name}
        </div>
        <div style={{ flex: 1, borderBottom: `1px solid ${color}55` }} />
        <div style={{ flex: 1 }} />
      </motion.div>
    );
  }

  const isGray = node.kind === 'external';
  const fill = `color-mix(in srgb, ${color} ${isGray ? 22 : 26}%, ${NODE_BG})`;
  const shape: CSSProperties =
    node.kind === 'db'
      ? { borderRadius: '50% / 14%' }
      : node.kind === 'mobile'
        ? { borderRadius: 14, outline: `1px solid ${color}88`, outlineOffset: '-0.45vw' }
        : node.kind === 'person'
          ? { borderRadius: '1.6vw 1.6vw 10px 10px' }
          : { borderRadius: 8 };

  return (
    <motion.div initial={false} animate={animate} transition={{ duration: 0.4 }} style={{ ...base, ...shape, border: `2px solid ${color}`, background: fill, boxShadow: glow, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0.3vw 0.5vw', color: '#fff' }}>
      {node.kind === 'person' && (
        <div style={{ position: 'absolute', top: '-2.2vw', left: '50%', width: '2.6vw', height: '2.6vw', marginLeft: '-1.3vw', borderRadius: '50%', border: `2px solid ${color}`, background: fill, boxSizing: 'border-box' }} />
      )}
      {node.kind === 'browser' && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '0.9vw', borderBottom: `1px solid ${color}`, display: 'flex', gap: '0.25vw', alignItems: 'center', paddingLeft: '0.4vw' }}>
          {[0, 1, 2].map((dot) => <i key={dot} style={{ width: '0.35vw', height: '0.35vw', borderRadius: '50%', background: color }} />)}
        </div>
      )}
      <div style={{ fontWeight: 700, fontSize: `${0.98 * scale}vw`, lineHeight: 1.1, marginTop: node.kind === 'browser' ? '0.6vw' : 0 }}>{node.name}</div>
      {node.tech && <div style={{ fontFamily: C.mono, fontSize: `${0.66 * scale}vw`, color: C.dim, marginTop: '0.15vw' }}>[{node.tech}]</div>}
      {node.desc && <div style={{ fontSize: `${0.74 * scale}vw`, lineHeight: 1.2, marginTop: '0.25vw', color: 'rgb(255 255 255 / 0.85)' }}>{node.desc}</div>}
    </motion.div>
  );
}

/** Tiny illustration of the UML diagram that goes with each 4+1 view. */
export function ViewSketch({ view, color }: { view: 'logica' | 'despliegue' | 'procesos' | 'fisica' | 'escenarios'; color: string }) {
  const stroke = { stroke: color, strokeWidth: 1.2, fill: 'none' } as const;
  const draw = { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.8 } };
  return (
    <svg viewBox="0 0 200 70" style={{ width: '100%', height: '100%' }}>
      {view === 'logica' && (
        <g>
          {[[10, 8], [80, 8], [150, 8], [80, 44]].map(([x, y], index) => (
            <g key={index}>
              <motion.rect x={x} y={y} width="42" height="20" rx="2" {...stroke} {...draw} />
              <line x1={x} y1={y + 8} x2={x + 42} y2={y + 8} stroke={color} strokeWidth="0.8" />
            </g>
          ))}
          <motion.path d="M52 18 H80 M122 18 H150 M101 28 V44" {...stroke} {...draw} strokeDasharray="3 2" />
        </g>
      )}
      {view === 'despliegue' && (
        <g>
          {[[12, 22, 'ui.js'], [80, 6, 'core.jar'], [80, 42, 'utils.lib'], [150, 22, 'db.dll']].map(([x, y, label]) => (
            <g key={label as string}>
              <motion.rect x={x as number} y={y as number} width="44" height="20" rx="2" {...stroke} {...draw} />
              <rect x={(x as number) - 3} y={(y as number) + 4} width="6" height="4" fill={color} />
              <rect x={(x as number) - 3} y={(y as number) + 11} width="6" height="4" fill={color} />
              <text x={(x as number) + 24} y={(y as number) + 13} fontSize="7" fill="#fff" textAnchor="middle" fontFamily="monospace">{label as string}</text>
            </g>
          ))}
          <motion.path d="M56 30 L80 18 M56 34 L80 50 M124 16 L150 30 M102 26 V42" {...stroke} {...draw} strokeDasharray="3 2" />
        </g>
      )}
      {view === 'procesos' && (
        <g>
          <circle cx="10" cy="35" r="5" fill={color} />
          <motion.path d="M15 35 H32 M72 35 H88 M120 35 H138 M168 35 H180" {...stroke} {...draw} />
          <motion.rect x="32" y="25" width="40" height="20" rx="9" {...stroke} {...draw} />
          <motion.path d="M104 21 L120 35 L104 49 L88 35 Z" {...stroke} {...draw} />
          <motion.rect x="138" y="25" width="30" height="20" rx="9" {...stroke} {...draw} />
          <circle cx="188" cy="35" r="6" {...stroke} />
          <circle cx="188" cy="35" r="3.5" fill={color} />
        </g>
      )}
      {view === 'fisica' && (
        <g>
          {[[18, 'Servidor web'], [118, 'Servidor BD']].map(([x, label]) => (
            <g key={label as string}>
              <motion.path d={`M${x} 18 L${(x as number) + 8} 10 H${(x as number) + 72} V52 L${(x as number) + 64} 60 H${x} Z M${x} 18 H${(x as number) + 64} V60 M${(x as number) + 64} 18 L${(x as number) + 72} 10`} {...stroke} {...draw} />
              <text x={(x as number) + 32} y="42" fontSize="7.5" fill="#fff" textAnchor="middle" fontFamily="monospace">{label as string}</text>
            </g>
          ))}
          <motion.path d="M82 38 H118" {...stroke} {...draw} />
        </g>
      )}
      {view === 'escenarios' && (
        <g>
          <circle cx="16" cy="14" r="5" {...stroke} />
          <path d="M16 19 V36 M7 25 H25 M16 36 L9 50 M16 36 L23 50" {...stroke} />
          <motion.path d="M26 30 L66 18 M26 32 L66 50" {...stroke} {...draw} />
          <motion.ellipse cx="100" cy="18" rx="34" ry="11" {...stroke} {...draw} />
          <motion.ellipse cx="100" cy="52" rx="34" ry="11" {...stroke} {...draw} />
          <motion.ellipse cx="170" cy="35" rx="26" ry="10" {...stroke} {...draw} strokeDasharray="3 2" />
          <motion.path d="M134 22 L148 30 M134 48 L148 40" {...stroke} {...draw} strokeDasharray="3 2" />
        </g>
      )}
    </svg>
  );
}
