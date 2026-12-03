import { Step, type SlideMeta } from '../../deck';
import { ThemedCard, ThemedSlide } from '../../kit';
import { C, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Agenda', seccion: 'Simulación', steps: 6, transition: 'slide' };

const BLOCKS = [
  ['01', 'Fundamentos', 'Qué es simular, modelos, etapas y clasificación de variables.'],
  ['02', 'Evento a evento', 'TEI, TPLL/TPS, HV, el algoritmo, la prueba de escritorio y los resultados.'],
  ['03', 'Variantes', 'Arrepentimiento, N puestos, tiempo comprometido y almacenamiento intermedio.'],
  ['04', 'Variables aleatorias', 'fdp, F(x), método de la inversa y del rechazo.'],
  ['05', 'Δt constante', 'Eventos propios y comprometidos, TEF y cómo determinar la metodología.'],
  ['06', 'Dinámica', 'Diagramas de bloques, almacenamiento, flujos y cantidad de simulaciones.'],
] as const;

export default function Agenda() {
  return (
    <ThemedSlide theme={THEME} kicker="El recorrido" title="Seis bloques" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2vw', marginTop: '1.8vw' }}>
        {BLOCKS.map(([number, name, body], index) => (
          <Step key={number} at={index + 1} effect="pop">
            <ThemedCard style={{ minHeight: '10vw' }}>
              <span style={{ fontFamily: C.mono, color: C.accent, fontSize: '1vw' }}>BLOQUE {number}</span>
              <span className="c-title">{name}</span>
              <span className="c-body">{body}</span>
            </ThemedCard>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
