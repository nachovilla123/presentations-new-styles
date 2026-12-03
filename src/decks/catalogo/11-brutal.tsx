import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Neobrutalism',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('brutal').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoBrutal() {
  return <CatalogSlide family="brutal" />;
}
