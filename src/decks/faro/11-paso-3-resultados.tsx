import type { SlideMeta } from '../../deck';
import { Paso } from './parts/Paso';

export const meta: SlideMeta = {
  title: 'Paso 3 · Resultados',
  seccion: '2. Cómo funciona',
  transition: 'fade',
  notes:
    'Joaquín · 0:40 — El tablero muestra el punto de partida. De los 145 problemas, 73 ya tienen una corrección propuesta y 72 necesitan una decisión del equipo. Cada corrección es un Pull Request chico, con su criterio y su cambio. Lo que no se puede corregir sin riesgo va a un Issue, con el motivo.',
};

export default function Paso3() {
  return (
    <Paso
      n={3}
      clip="resultados"
      titulo="Ver el resultado"
      alt="Paso 3: el tablero con el punto de partida, la lista de Pull Requests con cada corrección y la de Issues con lo que decide el equipo."
    />
  );
}
