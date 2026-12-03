import type { SlideMeta } from '../../deck';
import { Demo } from './parts/Demo';

export const meta: SlideMeta = {
  title: 'Caso 3 · Un error nuevo',
  seccion: '2. Cómo funciona',
  transition: 'zoom',
  notes:
    'Joaquín / Matías · 5:15 · DEMO EN VIVO — [Antes (minuto 0:30): Matías ya subió el commit que saca el texto alternativo de la foto de Soporte y lanzó la auditoría desde la notebook 2.] Joaquín: el último caso es en vivo; sacamos el texto alternativo de una foto y lanzamos la auditoría. Julián, con TalkBack: «Toco la foto, y el lector solo dice “imagen”.» [Ignacio abre el hallazgo 1.1.1.] Joaquín: FARO lo encontró y la IA propuso una descripción. [Matías abre el PR en la notebook 2.] Matías: lo leo, me parece correcto, y lo apruebo yo. [Mergea; se publica en menos de un minuto.] Julián: «Vuelvo a tocar la foto…» y ahora TalkBack la describe. [Ignacio abre el Issue del formulario y descarga el PDF.] Ignacio: no todo se corrige solo; esto es un Issue, y este es el informe para un regulador. → Manuel y Joaquín cierran con lo que aprendimos.',
};

export default function Caso3() {
  return (
    <Demo
      caso="Caso 3"
      titulo="Un error nuevo, corregido en vivo"
      bajada="Una foto pierde su descripción. La IA la recupera; una persona la aprueba."
    />
  );
}
