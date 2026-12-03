import type { SlideMeta } from '../../deck';
import { Demo } from './parts/Demo';

export const meta: SlideMeta = {
  title: 'Caso 1 · Auditar una URL',
  seccion: '2. Cómo funciona',
  transition: 'zoom',
  notes:
    'Ignacio · 2:00 · DEMO EN VIVO — El 96 % de los sitios tiene errores de accesibilidad. Para verlo, alcanza con una dirección. [Ignacio pasa a la consola, pega la URL elegida y lanza «Auditar una URL».] Mientras carga: FARO abre la página en un navegador real y la revisa contra los 38 criterios que puede medir; también prueba el recorrido con teclado. Esta auditoría rápida solo detecta: no corrige y no hace falta conectar nada. [Abre el hallazgo más claro.] Qué criterio incumple, a quién afecta y dónde está. Para corregirlo hay que conectar el repositorio: eso es el segundo caso. → Joaquín les cuenta el circuito completo.',
};

export default function Caso1() {
  return <Demo caso="Caso 1" titulo="Cualquier sitio, en segundos" bajada="Una dirección. Nada que conectar." />;
}
