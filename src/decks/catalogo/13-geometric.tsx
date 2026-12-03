import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Geométrico · Memphis · Swiss',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('geometric').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoGeometric() {
  return <CatalogSlide family="geometric" />;
}
