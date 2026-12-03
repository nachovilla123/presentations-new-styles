import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Isométrico · Low poly · Line art',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('isometric').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoIsometric() {
  return <CatalogSlide family="isometric" />;
}
