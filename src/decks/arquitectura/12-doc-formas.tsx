import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Formas de documentar una arquitectura',
  seccion: 'Documentar una arquitectura',
  steps: 4,
  transition: 'slide',
  notes: '¿Qué formas hay de documentar una arquitectura? Modelo 4+1, Modelo C4, Componentes y Conectores, y otras. Hoy profundizamos en 4+1 y C4.',
};

function Glyph({ kind, color }: { kind: number; color: string }) {
  const s = { stroke: color, strokeWidth: 2.5, fill: 'none' } as const;
  return (
    <svg viewBox="0 0 80 60" style={{ width: '8vw', height: '6vw' }}>
      {kind === 0 && (
        <g>
          <rect x="6" y="4" width="30" height="22" rx="3" {...s} />
          <rect x="44" y="4" width="30" height="22" rx="3" {...s} />
          <rect x="6" y="34" width="30" height="22" rx="3" {...s} />
          <rect x="44" y="34" width="30" height="22" rx="3" {...s} />
          <ellipse cx="40" cy="30" rx="13" ry="9" fill={color} />
        </g>
      )}
      {kind === 1 && (
        <g>
          <rect x="4" y="4" width="72" height="52" rx="3" {...s} />
          <rect x="16" y="13" width="48" height="34" rx="3" {...s} />
          <rect x="27" y="21" width="26" height="18" rx="3" {...s} />
          <rect x="35" y="26" width="10" height="8" fill={color} />
        </g>
      )}
      {kind === 2 && (
        <g>
          <rect x="4" y="20" width="20" height="20" rx="3" {...s} />
          <rect x="56" y="4" width="20" height="20" rx="3" {...s} />
          <rect x="56" y="36" width="20" height="20" rx="3" {...s} />
          <path d="M24 28 L56 14 M24 32 L56 46" {...s} strokeDasharray="4 3" />
          <circle cx="40" cy="21" r="3" fill={color} />
          <circle cx="40" cy="39" r="3" fill={color} />
        </g>
      )}
      {kind === 3 && <text x="40" y="40" textAnchor="middle" fontSize="34" fill={color} fontWeight="700">…</text>}
    </svg>
  );
}

const WAYS = [
  { name: 'Modelo 4+1', body: 'Varias vistas del sistema, cada una para una perspectiva distinta.', color: PALETTE.orange },
  { name: 'Modelo C4', body: 'Cuatro niveles de detalle: hacer zoom del contexto al código.', color: PALETTE.blue },
  { name: 'Componentes y Conectores', body: 'Las piezas en ejecución y cómo se comunican.', color: PALETTE.green },
  { name: 'Otras', body: 'Hay más notaciones: lo importante es comunicar.', color: PALETTE.purple },
] as const;

export default function DocFormas() {
  return (
    <ThemedSlide theme={THEME} kicker="Documentar una arquitectura" title="¿Qué formas hay de documentarla?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.4vw', marginTop: '3vw' }}>
        {WAYS.map((way, index) => (
          <Step key={way.name} at={index + 1} effect="pop">
            <div style={{ height: '100%', boxSizing: 'border-box', padding: '1.4vw', borderRadius: 14, background: C.panel, border: `2px solid ${way.color}`, display: 'flex', flexDirection: 'column', gap: '0.9vw' }}>
              <Glyph kind={index} color={way.color} />
              <div style={{ fontWeight: 800, fontSize: '1.6vw', color: way.color, lineHeight: 1.1 }}>{way.name}</div>
              <div style={{ fontSize: '1.15vw', lineHeight: 1.4 }}>{way.body}</div>
            </div>
          </Step>
        ))}
      </div>
      <Step at={2} effect="rise" delay={0.4}>
        <p style={{ marginTop: '2.4vw', fontSize: '1.3vw', color: C.dim }}>
          Hoy vemos en detalle <b style={{ color: PALETTE.orange }}>4+1</b> y <b style={{ color: PALETTE.blue }}>C4</b>.
        </p>
      </Step>
    </ThemedSlide>
  );
}
