import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Glitch',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('glitch').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoGlitch() {
  return <CatalogSlide family="glitch" />;
}
