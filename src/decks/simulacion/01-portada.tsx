import { MaskWords, type SlideMeta } from '../../deck';
import { Marquee, ThemedChip, ThemedSlide } from '../../kit';
import { COVER_THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Portada', seccion: 'Simulación', transition: 'fade' };

export default function Portada() {
  return (
    <ThemedSlide theme={COVER_THEME} kicker="Simulación · material de estudio" title={<MaskWords text="Simulación, en movimiento" delay={0.3} accentFrom={1} />}>
      <p className="sub reveal mt-m" style={{ maxWidth: '46ch' }}>
        Toda la materia animada: modelos y variables, evento a evento, tiempo comprometido, variables aleatorias, Δt constante y simulación dinámica.
      </p>
      <div className="chips reveal mt-m">
        <ThemedChip>Evento a evento</ThemedChip>
        <ThemedChip>Tiempo comprometido</ThemedChip>
        <ThemedChip>Inversa y rechazo</ThemedChip>
        <ThemedChip>Δt constante</ThemedChip>
        <ThemedChip>Dinámica</ThemedChip>
      </div>
      <div className="mt-l" style={{ opacity: 0.8 }}>
        <Marquee words={['TEI', 'EFNC', 'EFC', 'TPLL', 'TPS', 'HV', 'NS', 'PTO', 'PPS', 'TC', 'F⁻¹(U)', 'rechazo', 'TEF', 'Δt', 'Stella']} />
      </div>
    </ThemedSlide>
  );
}
