import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Paper collage',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('paper').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoPaper() {
  return <CatalogSlide family="paper" />;
}
