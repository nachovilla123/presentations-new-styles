import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = { title: 'Variables aleatorias', seccion: 'Variables aleatorias', transition: 'fade' };

export default function VaCorte() {
  return (
    <SectionCut
      kicker="Bloque 04"
      title="Variables aleatorias"
      lead="La computadora da uniformes entre 0 y 1. Hay que transformarlos para que respondan a la fdp del dato."
      topics={['fdp', 'F(x)', 'Función inversa', 'Rechazo']}
    />
  );
}
