import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Pop art',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('pop').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoPop() {
  return <CatalogSlide family="pop" />;
}
