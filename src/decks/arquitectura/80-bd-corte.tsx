import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Base de datos compartida',
  seccion: 'Integración',
  transition: 'zoom',
  notes: 'Último mecanismo de integración "clásico": en lugar de llamar a la funcionalidad del otro sistema (APIs) o mandarle mensajes (colas), todos leen y escriben en la misma base de datos.',
};

export default function BdCorte() {
  return (
    <SectionCut
      kicker="Integración de sistemas"
      title="Base de datos compartida"
      lead="Integrar sin llamarse: todos los componentes leen y escriben en la misma base."
      topics={['La idea', 'Ventajas', 'Performance', 'Acoplamiento', 'Seguridad (CIA)']}
    />
  );
}
