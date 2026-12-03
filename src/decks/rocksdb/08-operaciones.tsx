import { AnimatePresence, motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { C, Note, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Operaciones básicas', seccion: 'Operaciones', steps: 4 };

const LINEAS: { code: string; result: string }[] = [
  { code: 'DB::Open(options, "/tmp/db", &db)', result: 'abre la base (create_if_missing la crea)' },
  { code: 'db->Put("usuario:101", "Ana")', result: 'crea el registro' },
  { code: 'db->Get("usuario:101", &valor)', result: 'devuelve "Ana"' },
  { code: 'db->Put("usuario:101", "Ana Gómez")', result: 'actualiza el valor' },
  { code: 'db->Delete("usuario:101")', result: 'elimina el registro' },
];

export default function Operaciones() {
  const step = useStep();
  const valor = step === 0 ? null : step === 4 ? null : step >= 3 ? 'Ana Gómez' : 'Ana';
  const isReading = step === 2;

  return (
    <Slide kicker="Operaciones básicas" title="Operaciones básicas" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '3vw', marginTop: '2vw' }}>
        <div style={{ fontFamily: C.mono, fontSize: '1.2vw', background: C.code, borderRadius: 10, padding: '1.4vw' }}>
          {LINEAS.map((linea, index) => (
            <motion.div key={linea.code} initial={false} animate={{ opacity: index <= step ? 1 : 0.18, x: index === step ? 8 : 0 }} style={{ padding: '0.55vw 0' }}>
              <div style={{ color: index === step ? '#ff7a5c' : '#e8ecf5' }}>{linea.code}</div>
              <div style={{ color: '#6b7a99', fontSize: '1vw' }}>// {linea.result}</div>
            </motion.div>
          ))}
        </div>

        <div>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim, marginBottom: '0.6vw' }}>contenido de la base</div>
          <div style={{ borderRadius: 10, border: `2px solid ${C.ink}`, background: C.bg, minHeight: '10vw', padding: '1vw' }}>
            <AnimatePresence mode="wait">
              {valor ? (
                <motion.div
                  key={valor}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1, boxShadow: isReading ? `0 0 2vw ${C.accent}` : '0 0 0 transparent' }}
                  exit={{ opacity: 0, scale: 0.8, x: 40 }}
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderRadius: 10, overflow: 'hidden', fontFamily: C.mono, fontSize: '1.15vw' }}
                >
                  <div style={{ background: C.ink, color: '#fff', padding: '0.8vw' }}>usuario:101</div>
                  <div style={{ background: C.accent, color: '#fff', padding: '0.8vw' }}>{valor}</div>
                </motion.div>
              ) : (
                <motion.div key="vacia" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ color: C.dim, fontSize: '1.2vw' }}>
                  (vacía)
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {isReading && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '1vw', fontFamily: C.mono, fontSize: '1.3vw', color: C.accent }}>
              valor = "Ana"
            </motion.div>
          )}
        </div>
      </div>
      <Note>Put inserta o actualiza según exista la clave.</Note>
    </Slide>
  );
}
