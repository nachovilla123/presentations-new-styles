import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Efectos de movimiento',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('efectos').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoEfectos() {
  return <CatalogSlide family="efectos" />;
}
