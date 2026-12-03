import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Integración de sistemas',
  seccion: 'Integración',
  transition: 'zoom',
  notes: 'Tercer bloque de la clase: qué es integrar, por qué, un ejemplo (Telepase) y los mecanismos de integración, empezando por las APIs y SOAP.',
};

export default function IntegracionCorte() {
  return (
    <SectionCut
      kicker="Bloque 03"
      title="Integración de sistemas"
      lead="Ningún sistema vive aislado: cómo hacemos que hablen entre sí."
      topics={['Qué y por qué', 'Ejemplo: Telepase', 'Mecanismos', 'Web Service y API', 'SOAP', 'REST vs SOAP']}
    />
  );
}
