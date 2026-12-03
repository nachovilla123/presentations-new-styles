import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Texto y datos animados',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('texto').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoTexto() {
  return <CatalogSlide family="texto" />;
}
