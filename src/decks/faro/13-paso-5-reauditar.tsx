import type { SlideMeta } from '../../deck';
import { Paso } from './parts/Paso';

export const meta: SlideMeta = {
  title: 'Paso 5 · Re-auditar',
  seccion: '2. Cómo funciona',
  transition: 'fade',
  notes:
    'Joaquín · 0:35 — Con los cambios publicados, se vuelve a auditar. Cortamos la espera: cinco minutos. De 145 problemas a 73. El cumplimiento pasa de 66 a 79 %: ahora son 30 de los 38 criterios. Color, foco tapado e idioma quedaron en cero; lo que queda está en los Issues. → Seguimos con el último caso, en vivo.',
};

export default function Paso5() {
  return (
    <Paso
      n={5}
      clip="reauditar"
      titulo="Volver a auditar"
      alt="Paso 5: la re-auditoría baja de 145 a 73 problemas y el cumplimiento sube de 66 % a 79 %. Idioma, color y foco tapado quedan en cero."
    />
  );
}
