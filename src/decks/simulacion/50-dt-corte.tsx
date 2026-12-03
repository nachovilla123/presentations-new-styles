import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = { title: 'Δt constante', seccion: 'Δt constante', transition: 'fade' };

export default function DtCorte() {
  return (
    <SectionCut
      kicker="Bloque 05"
      title="Δt constante"
      lead="Cuando los datos vienen en densidades (cantidad por unidad de tiempo), el tiempo avanza de a un Δt fijo."
      topics={['Elegir el Δt', 'Eventos propios', 'Eventos comprometidos', 'TEF', 'EaE vs Δt']}
    />
  );
}
