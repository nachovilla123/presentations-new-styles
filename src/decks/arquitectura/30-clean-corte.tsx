import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Clean Architecture',
  seccion: 'Clean Architecture',
  transition: 'fade',
  notes: 'Segundo bloque: después de ver cómo documentar una arquitectura, vemos cómo organizarla por dentro. Clean Architecture y su prima, la Arquitectura Hexagonal (puertos y adaptadores).',
};

export default function CleanCorte() {
  return (
    <SectionCut
      kicker="Bloque 02"
      title="Clean Architecture"
      lead="Cómo organizar el código por dentro para que el negocio no dependa de los detalles."
      topics={['Capas concéntricas', 'Regla de dependencia', 'Arquitectura Hexagonal', 'Puertos y adaptadores']}
    />
  );
}
