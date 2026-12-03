import { MaskWords, type SlideMeta } from '../../deck';
import { Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Demo', seccion: 'Demo', transition: 'zoom' };

export default function Demo() {
  return (
    <Slide align="center" titleSize="var(--fs-cover)" title={<MaskWords text="¡Demo!" delay={0.2} accentFrom={0} />} />
  );
}
