import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'BD compartida: problemas',
  seccion: 'Integración',
  steps: 4,
  transition: 'slide',
  notes: 'Los cuatro problemas que marca la cátedra. En las próximas slides vemos tres de ellos en acción: performance, acoplamiento al modelo (que hace que sea difícil de cambiar) y seguridad (CIA: confidencialidad, integridad y disponibilidad).',
};

const PROBLEMS = [
  { tag: '⏳', title: 'Performance', body: 'Todos compiten por la misma base: conexiones, CPU, locks.', color: PALETTE.orange },
  { tag: '🔗', title: 'Acoplamiento', body: 'Cada app depende del modelo de datos de las demás.', color: PALETTE.pink },
  { tag: '🧱', title: 'Difícil de cambiar', body: 'Tocar una tabla obliga a coordinar con todos los que la usan.', color: PALETTE.purple },
  { tag: '🔐', title: 'Seguridad (CIA)', body: 'Confidencialidad, integridad y disponibilidad de datos compartidos.', color: PALETTE.red },
] as const;

export default function BdProblemas() {
  return (
    <ThemedSlide theme={THEME} kicker="Base de datos compartida" title="Problemas" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.2vw', marginTop: '2.5vw' }}>
        {PROBLEMS.map((problem, index) => (
          <Step key={problem.title} at={index + 1} effect="drop">
            <div style={{ height: '34vh', boxSizing: 'border-box', padding: '1.4vw', borderRadius: 14, border: `2px solid ${problem.color}`, background: C.panel, display: 'flex', flexDirection: 'column', gap: '0.8vw' }}>
              <span style={{ fontSize: '3vw' }}>{problem.tag}</span>
              <span style={{ fontWeight: 800, fontSize: '1.6vw', color: problem.color }}>{problem.title}</span>
              <span style={{ fontSize: '1.25vw', lineHeight: 1.45 }}>{problem.body}</span>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
