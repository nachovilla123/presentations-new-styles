import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Glass',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('glass').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoGlass() {
  return <CatalogSlide family="glass" />;
}
