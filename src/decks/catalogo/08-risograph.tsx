import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Risograph',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('risograph').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoRisograph() {
  return <CatalogSlide family="risograph" />;
}
