import type { SlideMeta } from '../../deck';
import { CatalogSlide, entriesOf } from '../../catalog';

export const meta: SlideMeta = {
  title: 'Catálogo · Clay 3D',
  seccion: 'Catálogo',
  steps: Math.max(entriesOf('clay').length - 1, 0),
  transition: 'fade',
};

export default function CatalogoClay() {
  return <CatalogSlide family="clay" />;
}
