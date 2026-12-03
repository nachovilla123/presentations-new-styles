import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = { title: 'Evento a evento', seccion: 'Evento a evento', transition: 'fade' };

export default function EaeCorte() {
  return (
    <SectionCut
      kicker="Bloque 02"
      title="Evento a evento"
      lead="El reloj no avanza minuto a minuto: salta de un evento al siguiente."
      topics={['Avance del tiempo', 'Siglas', 'TEI', 'Algoritmo', 'Prueba de escritorio']}
    />
  );
}
