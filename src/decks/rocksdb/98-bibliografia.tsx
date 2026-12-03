import type { SlideMeta } from '../../deck';
import { C, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Bibliografía', seccion: 'Cierre' };

const FUENTES: { tema: string; url: string }[] = [
  { tema: 'Contexto general', url: 'https://en.wikipedia.org/wiki/RocksDB' },
  { tema: 'Motivos de creación', url: 'https://rocksdb.org/docs/support/faq' },
  { tema: 'Arquitectura y características', url: 'https://github.com/facebook/rocksdb/wiki/RocksDB-Overview' },
  { tema: 'Operaciones básicas', url: 'https://github.com/facebook/rocksdb/wiki/Basic-Operations' },
  { tema: 'Charla de Dhruba Borthakur', url: 'https://www.youtube.com/watch?v=V_C-T5S-w8g' },
  { tema: 'Charla de Dhruba Borthakur', url: 'https://www.youtube.com/watch?v=aKAJMd0iKtI' },
];

export default function Bibliografia() {
  return (
    <Slide title="Bibliografía" align="start">
      <div style={{ marginTop: '2vw', display: 'grid', gap: '0.9vw' }}>
        {FUENTES.map((fuente) => (
          <div key={fuente.url} style={{ display: 'grid', gridTemplateColumns: '22vw 1fr', gap: '1.4vw', fontSize: '1.3vw', borderBottom: `1px solid ${C.line}`, paddingBottom: '0.7vw' }}>
            <span>{fuente.tema}</span>
            <a href={fuente.url} target="_blank" rel="noreferrer" style={{ fontFamily: C.mono, fontSize: '1.05vw', color: C.accent, textDecoration: 'none' }}>
              {fuente.url.replace('https://', '')}
            </a>
          </div>
        ))}
      </div>
    </Slide>
  );
}
