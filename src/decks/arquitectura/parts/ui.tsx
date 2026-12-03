import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { MaskWords } from '../../../deck';
import { ThemedSlide } from '../../../kit';
import { C } from '../../kafka/parts/ui';

// Diagram primitives are shared with the Kafka deck so both look the same.
export { Box, C, Cell, Log, Mono, Note, Packet, Stage, useTick, Wire, WireLayer, type LogCell, type LogPointer } from '../../kafka/parts/ui';

/** Main theme of the deck and the one used for section breaks. */
export const THEME = 'isometric' as const;
export const CUT_THEME = 'low-poly' as const;

/** Extra colours for diagrams (layers, views, systems). */
export const PALETTE = {
  blue: '#4cc9f0',
  pink: '#f72585',
  green: '#b8f35c',
  purple: '#c77dff',
  orange: '#ff9f43',
  red: '#ff6b6b',
  teal: '#7affc9',
  yellow: '#ffd166',
} as const;

interface SectionCutProps {
  /** Small line above the title, for example "Bloque 2". */
  kicker: string;
  title: string;
  /** Short promise of what comes next. */
  lead?: string;
  /** Topics shown as chips. */
  topics?: readonly string[];
}

/** Section break: dark low-poly slide with a big title. */
export function SectionCut({ kicker, title, lead, topics = [] }: SectionCutProps) {
  return (
    <ThemedSlide theme={CUT_THEME} kicker={kicker} title={<MaskWords text={title} delay={0.25} />}>
      {lead && <p className="sub reveal mt-m" style={{ maxWidth: '46ch' }}>{lead}</p>}
      {topics.length > 0 && (
        <div className="chips reveal mt-m">
          {topics.map((topic) => <span key={topic} className="chip">{topic}</span>)}
        </div>
      )}
    </ThemedSlide>
  );
}

/** Dark code window. `children` is plain text; lines starting with `//` or `#` are dimmed. */
export function Code({ children, path, style, fontSize = '1.05vw' }: { children: string; path?: string; style?: CSSProperties; fontSize?: string }) {
  const lines = children.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  return (
    <div className="code-panel" style={style}>
      <div className="code-bar">
        <i className="dot d1" />
        <i className="dot d2" />
        <i className="dot d3" />
        {path && <span className="path">{path}</span>}
      </div>
      <pre className="code" style={{ fontSize }}>
        {lines.map((line, index) => {
          const isComment = /^\s*(\/\/|#|<!--)/.test(line);
          return (
            <span key={index} style={{ display: 'block', color: isComment ? '#6b7a99' : undefined }}>
              {line || ' '}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

/** Comparison table that reveals one row per step (`visibleRows`). First column is the criterion. */
export function CompareTable({ head, rows, visibleRows = rows.length, highlight }: { head: readonly string[]; rows: readonly (readonly ReactNode[])[]; visibleRows?: number; highlight?: number }) {
  const columns = `minmax(10vw, 1.1fr) repeat(${head.length - 1}, 1fr)`;
  return (
    <div style={{ display: 'grid', gap: '0.35vw', marginTop: '1.2vw' }}>
      <div style={{ display: 'grid', gridTemplateColumns: columns, gap: '0.35vw' }}>
        {head.map((cell, index) => (
          <div key={index} style={{ padding: '0.5vw 0.8vw', fontWeight: 800, fontSize: '1.15vw', color: index === 0 ? C.dim : C.accent, borderBottom: `2px solid ${index === 0 ? C.line : C.accent}` }}>{cell}</div>
        ))}
      </div>
      {rows.map((row, rowIndex) => (
        <motion.div
          key={rowIndex}
          initial={false}
          animate={{ opacity: rowIndex < visibleRows ? 1 : 0, y: rowIndex < visibleRows ? 0 : 10 }}
          transition={{ duration: 0.35 }}
          style={{ display: 'grid', gridTemplateColumns: columns, gap: '0.35vw', borderRadius: 8, background: highlight === rowIndex ? 'rgb(255 209 102 / 0.12)' : C.panel }}
        >
          {row.map((cell, index) => (
            <div key={index} style={{ padding: '0.55vw 0.8vw', fontSize: '1.05vw', lineHeight: 1.35, fontWeight: index === 0 ? 700 : 400, color: '#fff' }}>{cell}</div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

/** Clickable card that flips between a front (question/term) and a back (answer/detail). */
export function FlipCard({ front, back, isOpen, onToggle, color = C.accent, height = '9vh' }: { front: ReactNode; back: ReactNode; isOpen: boolean; onToggle: () => void; color?: string; height?: string }) {
  return (
    <button
      type="button"
      onClick={(event) => { onToggle(); event.currentTarget.blur(); }}
      style={{ textAlign: 'left', cursor: 'pointer', minHeight: height, padding: '0.7vw 1vw', borderRadius: 10, border: `2px solid ${isOpen ? color : C.line}`, background: isOpen ? 'rgb(255 255 255 / 0.1)' : C.panel, color: '#fff', font: 'inherit', fontSize: '1.05vw', lineHeight: 1.35, transition: 'border-color 0.3s, background 0.3s' }}
    >
      <motion.div key={isOpen ? 'back' : 'front'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {isOpen ? back : front}
      </motion.div>
    </button>
  );
}

/** Footer line with the course name, like the original slides. */
export function Catedra() {
  return (
    <div style={{ position: 'absolute', left: 'var(--pad, 3vw)', bottom: '1.2vw', fontFamily: C.mono, fontSize: '0.8vw', color: C.dim, zIndex: 3 }}>
      Cátedra Diseño de Sistemas · UTN BA
    </div>
  );
}
