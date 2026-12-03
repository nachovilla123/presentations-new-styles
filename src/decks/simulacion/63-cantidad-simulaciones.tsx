import { Step, type SlideMeta } from '../../deck';
import { ThemedCard, ThemedSlide } from '../../kit';
import { C, Note, P, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Cantidad de simulaciones', seccion: 'Simulación dinámica', steps: 4, transition: 'slide' };

const CASES = [
  { title: 'Lluvias: temporada alta y normal', verdict: '2 simulaciones', body: 'Períodos largos con fdp distintas para el mismo dato.', color: P.result },
  { title: 'Pasajeros: hábiles, sábado y domingo', verdict: 'según la decisión', body: 'Si quiero decidir distinto para cada caso, una corrida por caso.', color: P.control },
  { title: 'Pedidos de comida: semana vs. finde', verdict: '1 simulación', body: 'El pedido es para cualquier día: la decisión es una sola.', color: P.state },
  { title: 'Día de la Madre: se duplican ventas', verdict: '0 extra', body: 'Perturbación puntual: se decide aparte (duplicar el pedido).', color: P.arrival },
] as const;

export default function CantidadSimulaciones() {
  return (
    <ThemedSlide theme={THEME} kicker="Antes de correr" title="¿Cuántas simulaciones?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1vw', marginTop: '1.4vw' }}>
        {CASES.map((entry, index) => (
          <Step key={entry.title} at={index + 1} effect="flip">
            <ThemedCard style={{ minHeight: '8vw', borderLeft: `4px solid ${entry.color}` }}>
              <span className="c-title" style={{ fontSize: '1.3vw' }}>{entry.title}</span>
              <span style={{ fontFamily: C.mono, color: entry.color, fontWeight: 700, fontSize: '1.2vw' }}>→ {entry.verdict}</span>
              <span className="c-body">{entry.body}</span>
            </ThemedCard>
          </Step>
        ))}
      </div>
      <Note k="REGLA" color={C.accent}>Pesa más la cantidad de decisiones distintas que la cantidad de fdp. Una sola decisión (por ejemplo, una capacidad) = una sola simulación.</Note>
    </ThemedSlide>
  );
}
