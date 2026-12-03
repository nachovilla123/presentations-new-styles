import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { Count, EASE, FaroSlide, In, InP, useDraw, Words } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Mercado y negocio',
  seccion: '1. Quiénes somos y qué hicimos',
  transition: 'slide',
  steps: 2,
  notes:
    'Julián · 0:40 — FARO es para quienes construyen la web. En Argentina hay unos 700.000 sitios activos, y unas 5.000 organizaciones están obligadas por ley a ser accesibles (Ley 26.653 y BCRA). A ellas no les vendemos directo: los ciclos de venta de un banco son de seis a nueve meses. [paso 1] El camino es la agencia web: la organización le paga a la agencia 40–100 USD por mes por sitio; la agencia le paga a FARO unos 15 USD por sitio, con un margen del 60 al 80 %. Y FARO crece con cada agencia. [paso 2] Planes: Gratis (solo detecta), Pro 99 USD, Agencias 249 USD (15 sitios), Enterprise a cotizar. Con dos o tres agencias ya cubrimos la operación. → Matías les muestra dónde actúa FARO.',
};

const CIRCULOS = [
  { r: 260, cy: 280, fill: '#e8f1f3' },
  { r: 170, cy: 370, fill: '#b4eae8' },
  { r: 80, cy: 460, fill: '#133553' },
] as const;

const CADENA = [
  { titulo: 'Organización', texto: 'Cumple la ley y llega a más personas', oscuro: false },
  { titulo: 'Agencia web', texto: 'Suma un servicio, con 60–80 % de margen', oscuro: false },
  { titulo: 'FARO', texto: 'Crece con cada agencia', oscuro: true },
] as const;

const PLANES = [
  ['Gratis', 'USD 0'],
  ['Pro', 'USD 99'],
  ['Agencias', 'USD 249'],
  ['Enterprise', 'a cotizar'],
] as const;

function FlechaAbajo({ delay }: { delay: number }) {
  const line = useDraw(1, delay, 0.4);
  const head = useDraw(1, delay + 0.3, 0.3);
  return (
    <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'center', padding: '.9cqw 0' }}>
      <svg viewBox="0 0 24 34" style={{ height: '3.2cqw', width: 'auto', display: 'block' }}>
        <motion.line x1="12" y1="2" x2="12" y2="24" stroke="#2f6b73" strokeWidth="3.5" strokeLinecap="round" {...line} />
        <motion.polyline points="4,18 12,30 20,18" fill="none" stroke="#2f6b73" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" {...head} />
      </svg>
    </div>
  );
}

export default function Mercado() {
  return (
    <FaroSlide style={{ padding: '5cqw 7cqw 3.2cqw', gap: '1.6cqw', justifyContent: 'flex-start' }}>
      <div>
        <p className="t-h2" style={{ margin: 0 }}>
          <Words text="Para quienes construyen la web" />
        </p>
        <InP delay={0.3} style={{ margin: '.6cqw 0 0', fontSize: '2.2cqw', fontWeight: 500, color: '#496f7f' }}>
          La accesibilidad, al alcance de cada equipo de desarrollo
        </InP>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '.9fr 1.1fr', gap: '4cqw', alignItems: 'center', flex: 1 }}>
        <svg viewBox="0 0 600 560" style={{ width: '100%', height: 'auto', maxHeight: '31cqw', fontFamily: 'inherit' }} role="img" aria-label="Mercado: unos 700.000 sitios activos en Argentina; unas 5.000 organizaciones obligadas por ley; de 2 a 3 agencias el primer año.">
          {CIRCULOS.map((circulo, index) => (
            <motion.circle
              key={circulo.r}
              cx="300"
              cy={circulo.cy}
              r={circulo.r}
              fill={circulo.fill}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
              transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.3 + index * 0.35 }}
            />
          ))}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }}>
            <text x="300" y="92" textAnchor="middle" fontSize="50" fontWeight="800" fill="#133553">
              ~<Count to={700000} delay={0.55} duration={1.6} />
            </text>
            <text x="300" y="128" textAnchor="middle" fontSize="24" fill="#496f7f">sitios activos en .ar</text>
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
            <text x="300" y="268" textAnchor="middle" fontSize="46" fontWeight="800" fill="#133553">
              ~<Count to={5000} delay={0.9} duration={1.4} />
            </text>
            <text x="300" y="302" textAnchor="middle" fontSize="24" fill="#2f6b73">obligados por ley</text>
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.5 }}>
            <text x="300" y="462" textAnchor="middle" fontSize="40" fontWeight="800" fill="#fff">2–3</text>
            <text x="300" y="492" textAnchor="middle" fontSize="19" fill="#90dfde">agencias año 1</text>
          </motion.g>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column' }} role="list" aria-label="Cómo circula el dinero: la organización le paga a la agencia, y la agencia le paga a FARO.">
          {CADENA.map((nodo, index) => (
            <div key={nodo.titulo}>
              {index > 0 && <FlechaAbajo delay={index * 0.45 - 0.2} />}
              <In
                at={1}
                from="right"
                delay={index * 0.45}
                role="listitem"
                style={{
                  borderRadius: '1cqw',
                  padding: '.95cqw 1.8cqw',
                  borderLeft: `.55cqw solid ${nodo.oscuro ? '#4fc8f4' : '#2f6b73'}`,
                  background: nodo.oscuro ? '#133553' : '#f3f8f9',
                }}
              >
                <b style={{ display: 'block', fontSize: '2.2cqw', lineHeight: 1.1, color: nodo.oscuro ? '#fff' : '#133553' }}>{nodo.titulo}</b>
                <span style={{ display: 'block', marginTop: '.3cqw', fontSize: '1.5cqw', color: nodo.oscuro ? '#90dfde' : '#496f7f' }}>{nodo.texto}</span>
              </In>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', borderTop: '.15cqw solid #dceaee', paddingTop: '1.2cqw' }}>
        {PLANES.map(([plan, precio], index) => (
          <In
            key={plan}
            at={2}
            from="rise"
            delay={index * 0.1}
            style={{ display: 'flex', alignItems: 'baseline', gap: '.7cqw', borderRight: index < PLANES.length - 1 ? '.15cqw solid #cddfe4' : undefined, padding: '0 2cqw' }}
          >
            <span style={{ fontSize: '1.35cqw', color: '#496f7f' }}>{plan}</span>
            <b style={{ fontSize: '1.6cqw', color: '#133553' }}>{precio}</b>
          </In>
        ))}
      </div>
    </FaroSlide>
  );
}
