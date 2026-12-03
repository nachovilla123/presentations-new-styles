import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Colas de mensajes',
  seccion: 'Integración · Mensajería',
  transition: 'zoom',
  notes: 'Pasamos de APIs (sincrónicas, cliente que espera respuesta) a mensajería asíncrona: productor, cola y consumidor desacoplados en el tiempo.',
};

export default function ColasCorte() {
  return (
    <SectionCut
      kicker="Integración de sistemas"
      title="Colas de mensajes"
      lead="Comunicación asíncrona: quien envía no espera a quien procesa."
      topics={['Productor', 'Cola', 'Consumidor', 'Cola o Topic', 'Implementaciones']}
    />
  );
}
