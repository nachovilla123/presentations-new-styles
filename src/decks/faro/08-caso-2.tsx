import type { SlideMeta } from '../../deck';
import { Demo } from './parts/Demo';

export const meta: SlideMeta = {
  title: 'Caso 2 · El circuito completo',
  seccion: '2. Cómo funciona',
  transition: 'zoom',
  notes:
    'Joaquín · 0:10 · VIDEO NARRADO — El segundo caso es el circuito completo, con un repositorio conectado. Lo grabamos sobre una copia del sitio de EXWAITI, una empresa real. Son cinco pasos cortos; el video no tiene sonido, así que les vamos contando lo que pasa en pantalla.',
};

export default function Caso2() {
  return <Demo caso="Caso 2" titulo="El circuito completo" bajada="Cinco pasos, sobre el sitio de una empresa real." etiqueta="Video narrado" />;
}
