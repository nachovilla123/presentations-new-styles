import type { SlideMeta } from '../../deck';
import { motion } from 'motion/react';
import { C, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Agenda', seccion: 'RocksDB' };

const ITEMS = [
  'Historia y características, comparación con Redis',
  'Operaciones básicas',
  'Consistencia y disponibilidad',
  'Otras características',
  'Caso de uso',
  'Demo',
];

export default function Agenda() {
  return (
    <Slide title="Agenda">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2vw 3vw', marginTop: '2.4vw' }}>
        {ITEMS.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + index * 0.08, type: 'spring', stiffness: 140, damping: 18 }}
            style={{ display: 'flex', alignItems: 'baseline', gap: '1.4vw', fontSize: '1.7vw', padding: '1vw 0', borderBottom: `1px solid ${C.line}` }}
          >
            <span style={{ fontFamily: C.mono, color: C.accent, fontSize: '1.3vw' }}>{String(index + 1).padStart(2, '0')}</span>
            <span>{item}</span>
          </motion.div>
        ))}
      </div>
    </Slide>
  );
}
