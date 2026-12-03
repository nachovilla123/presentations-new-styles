import type { ReactNode } from 'react';
import { Step, type StepEffect } from '../../../deck';
import { C } from './ui';

export interface BulletItem {
  /** Short highlighted label (optional). */
  k?: string;
  text: ReactNode;
  color?: string;
}

/** Vertical list where each item appears on its own step (starting at `from`) and dims once passed. */
export function StepBullets({ items, from = 1, fontSize = '1.4vw', effect = 'left', gap = '0.9vw', isDimmed = true }: { items: readonly BulletItem[]; from?: number; fontSize?: string; effect?: StepEffect; gap?: string; isDimmed?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {items.map((item, index) => (
        <Step key={index} at={from + index} effect={effect} isDimmedWhenPast={isDimmed}>
          <div style={{ display: 'flex', gap: '0.9vw', alignItems: 'baseline', padding: '0.6vw 1vw', borderLeft: `4px solid ${item.color ?? C.accent}`, background: C.panel, borderRadius: '0 8px 8px 0', fontSize, lineHeight: 1.35, color: '#fff' }}>
            {item.k && <span style={{ fontFamily: C.mono, fontSize: '0.75em', fontWeight: 700, color: item.color ?? C.accent, whiteSpace: 'nowrap' }}>{item.k}</span>}
            <span>{item.text}</span>
          </div>
        </Step>
      ))}
    </div>
  );
}

/** Small XML envelope icon used as a packet label. */
export const ENVELOPE = '✉';

export interface CodeLine {
  text: string;
  /** Lines with the same group light up together. */
  group?: number;
}

/** Code panel whose lines light up by group: `active` groups are bright, the rest dimmed; lines with `group > shownUpTo` are hidden. */
export function GroupCode({ lines, active, shownUpTo = Infinity, path, fontSize = '1vw' }: { lines: readonly CodeLine[]; active: number; shownUpTo?: number; path?: string; fontSize?: string }) {
  return (
    <div className="code-panel">
      <div className="code-bar">
        <i className="dot d1" />
        <i className="dot d2" />
        <i className="dot d3" />
        {path && <span className="path">{path}</span>}
      </div>
      <pre className="code" style={{ fontSize }}>
        {lines.map((line, index) => {
          const group = line.group ?? 0;
          const isHidden = group > shownUpTo;
          const isActive = group === active;
          return (
            <span key={index} style={{ display: 'block', opacity: isHidden ? 0 : isActive ? 1 : 0.4, color: isActive ? C.accent : undefined, transition: 'opacity 0.4s, color 0.4s' }}>
              {line.text || ' '}
            </span>
          );
        })}
      </pre>
    </div>
  );
}
