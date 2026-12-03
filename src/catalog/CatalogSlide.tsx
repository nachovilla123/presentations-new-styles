import { AnimatePresence, motion } from 'motion/react';
import type { CSSProperties } from 'react';
import { useStep } from '../deck';
import { entriesOf, FAMILIES, type FamilyId } from './entries';

const TONES = {
  dark: { '--color-fg': '#f6f1e7', '--color-muted': 'rgb(246 241 231 / 0.6)', '--color-acento': '#e8482b', '--color-fondo': '#14120e' },
  light: { '--color-fg': '#14120e', '--color-muted': '#54504a', '--color-acento': '#e8482b', '--color-fondo': '#f3efe6' },
} as const;

interface CatalogSlideProps {
  family: FamilyId;
}

/** One catalog slide per family: pick a piece with "next", see it live and copy its snippet. */
export function CatalogSlide({ family }: CatalogSlideProps) {
  const step = useStep();
  const entries = entriesOf(family);
  const info = FAMILIES.find((candidate) => candidate.id === family);
  const activeIndex = Math.min(step, entries.length - 1);
  const entry = entries[activeIndex];
  const { Demo } = entry;

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '27% 1fr', gap: '3vw', padding: 'var(--pad)', background: '#0f1117', color: '#f2f2f2', fontFamily: "'IBM Plex Sans', sans-serif", boxSizing: 'border-box' }}>
      <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.4vw', minHeight: 0 }}>
        <p className="eyebrow" style={{ margin: 0 }}>Catálogo · {String(FAMILIES.indexOf(info!) + 1).padStart(2, '0')}</p>
        <h2 className="display" style={{ margin: 0, fontSize: 'clamp(26px, 3.2vw, 64px)', color: '#fff' }}>{info?.title}</h2>
        <p style={{ margin: 0, fontSize: 'clamp(13px, 1.1vw, 22px)', lineHeight: 1.5, color: 'rgb(255 255 255 / 0.62)' }}>{info?.summary}</p>
        <ul style={{ listStyle: 'none', margin: '1vw 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6vw' }}>
          {entries.map((item, index) => (
            <li
              key={item.name}
              style={{ padding: '0.6vw 1vw', borderLeft: `0.3vw solid ${index === activeIndex ? '#e8482b' : 'rgb(255 255 255 / 0.15)'}`, fontFamily: "'IBM Plex Mono', monospace", fontSize: 'clamp(12px, 1.15vw, 22px)', color: index === activeIndex ? '#fff' : 'rgb(255 255 255 / 0.45)', transition: 'all 0.3s' }}
            >
              {item.name}
            </li>
          ))}
        </ul>
        <p style={{ margin: 'auto 0 0', fontFamily: "'IBM Plex Mono', monospace", fontSize: 'clamp(10px, 0.95vw, 18px)', color: 'rgb(255 255 255 / 0.35)' }}>
          {entries.length > 1 ? '→ siguiente pieza' : 'única pieza de la familia'}
        </p>
      </aside>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.2vw', minHeight: 0, minWidth: 0 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={entry.name}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.2vw', flex: 1, minHeight: 0 }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            <div style={{ position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden', borderRadius: 14, border: '1px solid rgb(255 255 255 / 0.12)', background: entry.background, color: TONES[entry.tone]['--color-fg'], ...(TONES[entry.tone] as CSSProperties) }}>
              <div style={{ position: 'absolute', inset: 0, transform: entry.scale ? `scale(${entry.scale})` : undefined, transformOrigin: 'center' }}>
                <Demo />
              </div>
            </div>
            <div>
              <h3 style={{ margin: 0, fontFamily: "'IBM Plex Mono', monospace", fontSize: 'clamp(16px, 1.7vw, 34px)', color: '#fff' }}>&lt;{entry.name} /&gt;</h3>
              <p style={{ margin: '0.4vw 0 0', fontSize: 'clamp(12px, 1.1vw, 22px)', color: 'rgb(255 255 255 / 0.65)' }}>{entry.summary}</p>
            </div>
            <div className="code-panel" style={{ flex: '0 0 auto', maxHeight: '26vh' }}>
              <pre className="code" style={{ fontSize: 'clamp(11px, 1vw, 20px)' }}>{entry.code}</pre>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
