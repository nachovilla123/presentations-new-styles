import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { COVER_THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Cierre', seccion: 'Simulación', steps: 5, transition: 'curtain' };

const IDEAS = [
  'Primero clasificar variables: dato, control, estado, resultado.',
  'Evento a evento: el reloj salta al menor entre TPLL y TPS; la TEI dice qué agendar.',
  'Si el TA se conoce al llegar, alcanza con TC = max(T, TC) + TA.',
  'Los datos llegan como fdp: inversa si se puede despejar, rechazo si no.',
  'Densidades → Δt constante; detalle por evento → EaE. Los datos determinan.',
] as const;

export default function Cierre() {
  return (
    <ThemedSlide theme={COVER_THEME} kicker="Para llevarte" title="Cinco ideas que resuelven el parcial">
      <div className="sub mt-m" style={{ fontFamily: 'var(--font-body)', lineHeight: 1.5 }}>
        {IDEAS.map((idea, index) => (
          <Step key={idea} at={index + 1} effect="left">
            <div style={{ display: 'flex', gap: '1vw', marginTop: '0.8vw' }}>
              <span style={{ color: 'var(--color-acento)', fontWeight: 800 }}>{index + 1}</span>
              <span>{idea}</span>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
