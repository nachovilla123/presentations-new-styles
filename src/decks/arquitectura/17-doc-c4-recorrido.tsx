import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C4_COLORS, Diagram } from './parts/doc';
import { LEVEL_COMPONENTS } from './parts/doc-banking';
import { C, Packet, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'C4 nivel 3: seguir un caso de uso',
  seccion: 'Documentar una arquitectura',
  steps: 3,
  transition: 'slide',
  notes: 'Diagrama de componentes de la API Application (nivel 3). Cada paso (o clic en un botón) recorre un caso de uso por los componentes: se ve qué responsabilidad tiene cada uno y con qué contenedores o sistemas externos habla. Es la misma idea de trazabilidad que la vista +1 del 4+1.',
};

const W = 58;
const H = 56;

interface UseCase {
  id: string;
  name: string;
  hops: readonly (readonly [string, string])[];
  color: string;
}

const CASES: readonly UseCase[] = [
  { id: 'login', name: 'Iniciar sesión', color: PALETTE.blue, hops: [['spa', 'signin'], ['signin', 'security'], ['security', 'db']] },
  { id: 'reset', name: 'Resetear contraseña', color: PALETTE.pink, hops: [['spa', 'reset'], ['reset', 'security'], ['security', 'db'], ['reset', 'emailc'], ['emailc', 'email']] },
  { id: 'summary', name: 'Ver resumen de cuentas', color: PALETTE.green, hops: [['mobile', 'accounts'], ['accounts', 'facade'], ['facade', 'mainframe']] },
];

const HOP = 0.75;

export default function DocC4Recorrido() {
  const step = useStep();
  const [run, setRun] = useState<{ index: number; id: number } | null>(null);
  useEffect(() => setRun(step > 0 ? { index: step - 1, id: Date.now() } : null), [step]);

  const active = run ? CASES[run.index] : null;
  const byId = new Map(LEVEL_COMPONENTS.nodes.map((node) => [node.id, node]));
  const focus = active ? [...new Set(active.hops.flat())] : undefined;
  const focusEdges = active?.hops.map(([from, to]) => `${from}>${to}`);
  const touched = focus?.map((id) => byId.get(id)?.name ?? id);

  return (
    <ThemedSlide theme={THEME} kicker="Modelo C4 · nivel 3" title="Un caso de uso, paso a paso" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: `${W}vw 1fr`, gap: '2.5vw', marginTop: '1.2vw', alignItems: 'start' }}>
        <Diagram width={W} height={H} nodes={LEVEL_COMPONENTS.nodes} edges={LEVEL_COMPONENTS.edges} boundaries={LEVEL_COMPONENTS.boundaries} focus={focus} focusEdges={focusEdges}>
          {active && run && active.hops.map(([from, to], index) => {
            const a = byId.get(from);
            const b = byId.get(to);
            if (!a || !b) return null;
            return <Packet key={`${run.id}-${index}`} from={[`${a.x}%`, `${a.y}%`]} to={[`${b.x}%`, `${b.y}%`]} color={active.color} duration={HOP} delay={0.3 + index * HOP} />;
          })}
        </Diagram>

        <div>
          <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim, marginBottom: '0.6vw' }}>CASOS DE USO · clic para recorrer</div>
          <div style={{ display: 'grid', gap: '0.6vw' }}>
            {CASES.map((useCase, index) => {
              const isOn = active?.id === useCase.id;
              return (
                <button
                  key={useCase.id}
                  type="button"
                  onClick={(event) => { setRun({ index, id: Date.now() }); event.currentTarget.blur(); }}
                  style={{ padding: '0.7vw 1vw', borderRadius: 10, border: `2px solid ${useCase.color}`, background: isOn ? `color-mix(in srgb, ${useCase.color} 30%, transparent)` : C.panel, color: '#fff', font: 'inherit', fontSize: '1.2vw', fontWeight: 700, textAlign: 'left', cursor: 'pointer', transition: 'background 0.3s' }}
                >
                  ▶ {useCase.name}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            {active && touched && (
              <motion.div key={run?.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ marginTop: '1.4vw', paddingLeft: '1vw', borderLeft: `4px solid ${active.color}` }}>
                <div style={{ fontSize: '1.05vw', color: C.dim, marginBottom: '0.4vw' }}>Elementos que lo realizan:</div>
                <ol style={{ margin: 0, paddingLeft: '1.4vw', display: 'grid', gap: '0.25vw' }}>
                  {touched.map((name, index) => (
                    <motion.li key={name} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * HOP * 0.8 }} style={{ fontSize: '1vw', color: index === 0 ? C4_COLORS.container : '#fff' }}>
                      {name}
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ThemedSlide>
  );
}
