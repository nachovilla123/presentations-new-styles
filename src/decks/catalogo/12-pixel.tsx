import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Pixel · Retro OS',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('pixel').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoPixel() {
  return <CatalogSlide family="pixel" />;
}
