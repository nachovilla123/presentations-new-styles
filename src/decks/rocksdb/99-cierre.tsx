import { MaskWords, type SlideMeta } from '../../deck';
import { Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Cierre', seccion: 'Cierre', transition: 'curtain' };

export default function Cierre() {
  return (
    <Slide align="center" titleSize="var(--fs-cover)" title={<MaskWords text="¿Preguntas?" delay={0.2} accentFrom={0} />} />
  );
}
