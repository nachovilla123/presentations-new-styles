import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Documentar una arquitectura',
  seccion: 'Documentar una arquitectura',
  transition: 'zoom',
  notes: 'Primer bloque: por qué documentar una arquitectura y dos formas de hacerlo, el Modelo 4+1 (vistas) y el Modelo C4 (niveles de zoom).',
};

export default function DocSeccion() {
  return (
    <SectionCut
      kicker="Bloque 01"
      title="Documentar una arquitectura"
      lead="El mismo sistema, mirado desde distintas vistas y con distintos niveles de zoom."
      topics={['¿Por qué documentar?', 'Modelo 4+1', 'Modelo C4', 'Notación']}
    />
  );
}
