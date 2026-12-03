import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = { title: 'Variantes', seccion: 'Variantes', transition: 'fade' };

export default function VariantesCorte() {
  return (
    <SectionCut
      kicker="Bloque 03"
      title="Variantes"
      lead="El mismo esqueleto evento a evento, con gente que se arrepiente, más puestos o un tiempo comprometido."
      topics={['Arrepentimiento', 'N puestos', 'Tiempo comprometido', 'Almacenamiento intermedio']}
    />
  );
}
