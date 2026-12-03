import type { SlideMeta } from '../../deck';
import { Paso } from './parts/Paso';

export const meta: SlideMeta = {
  title: 'Paso 4 · Aprobar',
  seccion: '2. Cómo funciona',
  transition: 'fade',
  notes:
    'Joaquín · 0:40 — Abrimos un Pull Request. Dice qué criterio corrige, en qué archivo y por qué. El cambio es una línea: la página está en español pero decía estar en inglés. El equipo lo revisa como cualquier cambio de código, y una persona lo mergea: FARO nunca lo hace solo. Cada merge se publica en segundos.',
};

export default function Paso4() {
  return (
    <Paso
      n={4}
      clip="aprobar"
      titulo="Revisar y aprobar"
      alt="Paso 4: se abre un Pull Request de FARO, se lee el cambio y una persona lo mergea. El sitio se publica en segundos."
    />
  );
}
