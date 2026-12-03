import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { Step } from '../../../deck';
import { C, PALETTE } from './ui';

/** The three apps that share one database in the BD slides. */
export const BD_APPS = [
  { name: 'Ventas', color: PALETTE.orange, stack: 'Java' },
  { name: 'Facturación', color: PALETTE.purple, stack: '.NET' },
  { name: 'Logística', color: PALETTE.teal, stack: 'Python' },
] as const;

export interface BulletItem {
  k: string;
  text: ReactNode;
  color?: string;
}

/** Vertical list where each item appears on its own step (item i at step `from + i`). */
export function BdBullets({ items, from = 1, isDimmedWhenPast = true, fontSize = '1.3vw', gap = '0.7vw' }: { items: readonly BulletItem[]; from?: number; isDimmedWhenPast?: boolean; fontSize?: string; gap?: string }) {
  return (
    <div style={{ display: 'grid', gap }}>
      {items.map((item, index) => (
        <Step key={item.k} at={from + index} effect="left" isDimmedWhenPast={isDimmedWhenPast}>
          <div style={{ padding: '0.6vw 1vw', borderLeft: `4px solid ${item.color ?? C.accent}`, background: C.panel, borderRadius: '0 8px 8px 0', fontSize, lineHeight: 1.4 }}>
            <span style={{ display: 'block', fontFamily: C.mono, fontSize: '0.85vw', fontWeight: 700, letterSpacing: '0.05em', color: item.color ?? C.accent }}>{item.k}</span>
            {item.text}
          </div>
        </Step>
      ))}
    </div>
  );
}

/** Database cylinder drawn in SVG; `pulse` makes it glow (used for load/contention). */
export function DbCylinder({ label, sub, color = '#4cc9f0', width = '11vw', isDead, glow = 0, style, children }: { label: string; sub?: string; color?: string; width?: string; isDead?: boolean; glow?: number; style?: CSSProperties; children?: ReactNode }) {
  const stroke = isDead ? C.bad : color;
  return (
    <motion.div animate={{ opacity: isDead ? 0.4 : 1, filter: `drop-shadow(0 0 ${glow * 1.4}vw ${stroke})` }} transition={{ duration: 0.4 }} style={{ position: 'relative', width, ...style }}>
      <svg viewBox="0 0 100 110" style={{ width: '100%', display: 'block', overflow: 'visible' }}>
        <path d="M5 18 V92 A45 14 0 0 0 95 92 V18" fill="rgb(255 255 255 / 0.06)" stroke={stroke} strokeWidth="3" />
        <path d="M5 43 A45 14 0 0 0 95 43" fill="none" stroke={stroke} strokeWidth="2" opacity="0.6" />
        <path d="M5 68 A45 14 0 0 0 95 68" fill="none" stroke={stroke} strokeWidth="2" opacity="0.6" />
        <ellipse cx="50" cy="18" rx="45" ry="14" fill="rgb(255 255 255 / 0.12)" stroke={stroke} strokeWidth="3" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '38%', textAlign: 'center' }}>
        <div style={{ fontWeight: 800, fontSize: '1.2vw', color: stroke }}>{label}</div>
        {sub && <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim }}>{sub}</div>}
        {children}
      </div>
    </motion.div>
  );
}

/** Small pill-like toggle button group. */
export function Toggle<T extends string>({ options, value, onChange }: { options: readonly { id: T; label: string; color?: string }[]; value: T; onChange: (id: T) => void }) {
  return (
    <div style={{ display: 'flex', gap: '0.6vw', flexWrap: 'wrap' }}>
      {options.map((option) => {
        const isActive = option.id === value;
        const color = option.color ?? C.accent;
        return (
          <button
            key={option.id}
            type="button"
            onClick={(event) => { onChange(option.id); event.currentTarget.blur(); }}
            style={{ cursor: 'pointer', padding: '0.45vw 1vw', borderRadius: 999, border: `2px solid ${isActive ? color : C.line}`, background: isActive ? color : C.panel, color: isActive ? '#0f1626' : '#fff', font: 'inherit', fontFamily: C.mono, fontWeight: 700, fontSize: '1vw', transition: 'all 0.25s' }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
