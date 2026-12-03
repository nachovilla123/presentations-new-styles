import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Chrome · Y2K',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('chrome').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoChrome() {
  return <CatalogSlide family="chrome" />;
}
