import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Neon · Synthwave',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('neon').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoNeon() {
  return <CatalogSlide family="neon" />;
}
