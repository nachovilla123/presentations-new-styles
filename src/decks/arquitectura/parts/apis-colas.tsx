import type { CSSProperties, ReactNode } from 'react';
import { Step } from '../../../deck';
import { C } from './ui';

/** Bullet list where item `i` appears at step `first + i` and dims once the next one shows. */
export function StepBullets({ items, first = 1, color = C.accent, fontSize = '1.5vw', isDimmed = true }: { items: readonly ReactNode[]; first?: number; color?: string; fontSize?: string; isDimmed?: boolean }) {
  return (
    <div style={{ display: 'grid', gap: '1vw', marginTop: '1.4vw' }}>
      {items.map((item, index) => (
        <Step key={index} at={first + index} effect="left" isDimmedWhenPast={isDimmed}>
          <div style={{ display: 'flex', gap: '0.9vw', alignItems: 'baseline', fontSize, lineHeight: 1.35, color: '#fff' }}>
            <span style={{ width: '0.7vw', height: '0.7vw', borderRadius: '50%', background: color, flexShrink: 0, transform: 'translateY(-0.15vw)' }} />
            <span>{item}</span>
          </div>
        </Step>
      ))}
    </div>
  );
}

/** Small control button for interactive slides; blurs itself so arrow keys keep driving the deck. */
export function Btn({ children, onClick, color = C.accent, isActive = false, style }: { children: ReactNode; onClick: () => void; color?: string; isActive?: boolean; style?: CSSProperties }) {
  return (
    <button
      type="button"
      onClick={(event) => { onClick(); event.currentTarget.blur(); }}
      style={{ cursor: 'pointer', padding: '0.45vw 0.9vw', borderRadius: 8, border: `2px solid ${color}`, background: isActive ? color : 'transparent', color: isActive ? '#0f1626' : color, font: 'inherit', fontFamily: C.mono, fontSize: '0.95vw', fontWeight: 700, transition: 'background 0.2s, color 0.2s', ...style }}
    >
      {children}
    </button>
  );
}

/** Highlighted keyword inside a sentence. */
export function Hi({ children, color = C.accent }: { children: ReactNode; color?: string }) {
  return <strong style={{ color, fontWeight: 700 }}>{children}</strong>;
}

/** Small mono caption. */
export function Caption({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <p style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, margin: '0.8vw 0 0', ...style }}>{children}</p>;
}
