import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = { title: 'Simulación dinámica', seccion: 'Simulación dinámica', transition: 'fade' };

export default function DinamicaCorte() {
  return (
    <SectionCut
      kicker="Bloque 06"
      title="Simulación dinámica"
      lead="Un sistema continuo descrito por ecuaciones diferenciales que el software (Stella) resuelve por nosotros."
      topics={['Diagrama de bloques', 'Almacenamiento', 'Flujos', 'Euler / RK', 'Cantidad de simulaciones']}
    />
  );
}
