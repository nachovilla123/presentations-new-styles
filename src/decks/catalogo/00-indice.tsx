import type { SlideMeta } from '../../deck';
import { ENTRIES, FAMILIES } from '../../catalog';

export const meta: SlideMeta = { title: 'Catálogo · Índice', seccion: 'Catálogo', transition: 'fade' };

export default function Indice() {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: 'var(--pad)', background: '#0f1117', color: '#f2f2f2', fontFamily: "'IBM Plex Sans', sans-serif", boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <p className="eyebrow reveal" style={{ margin: 0 }}>Catálogo en vivo</p>
      <h1 className="display reveal" style={{ margin: '0.6vw 0 0', fontSize: 'var(--fs-title)', color: '#fff' }}>
        {ENTRIES.length} piezas, <span className="accent">{FAMILIES.length} familias</span>
      </h1>
      <p className="reveal" style={{ margin: '1vw 0 2vw', fontSize: 'clamp(13px, 1.2vw, 24px)', color: 'rgb(255 255 255 / 0.6)' }}>
        Avanzá con → : cada slide es una familia y cada pulsación muestra la siguiente pieza funcionando, con su código.
      </p>
      <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.9vw 2vw' }}>
        {FAMILIES.map((family, index) => (
          <div key={family.id} style={{ display: 'flex', gap: '0.8vw', alignItems: 'baseline', fontSize: 'clamp(12px, 1.15vw, 22px)' }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: '#e8482b' }}>{String(index + 1).padStart(2, '0')}</span>
            <span>{family.title}</span>
            <span style={{ marginLeft: 'auto', fontFamily: "'IBM Plex Mono', monospace", color: 'rgb(255 255 255 / 0.4)' }}>
              {ENTRIES.filter((entry) => entry.family === family.id).length}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
