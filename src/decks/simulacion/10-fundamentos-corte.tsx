import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = { title: 'Fundamentos', seccion: 'Fundamentos', transition: 'fade' };

export default function FundamentosCorte() {
  return (
    <SectionCut
      kicker="Bloque 01"
      title="Fundamentos"
      lead="Construir un modelo de la realidad, experimentar con él y decidir mejor."
      topics={['Qué es simular', 'Tipos de modelos', 'Etapas', 'Variables']}
    />
  );
}
