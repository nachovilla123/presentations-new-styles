import type { SlideMeta } from '../../deck';
import { Paso } from './parts/Paso';

export const meta: SlideMeta = {
  title: 'Paso 1 · Conectar',
  seccion: '2. Cómo funciona',
  transition: 'fade',
  notes:
    'Joaquín · 0:30 — La empresa entra a la consola de FARO por primera vez y conecta su repositorio con la GitHub App. La instalación se hace en GitHub: elige darle acceso a un solo repositorio. FARO propone cambios, pero nunca los mergea solo. De vuelta en la consola, FARO completa la dirección del sitio publicado y se eligen las 12 páginas a auditar. Configuración guardada.',
};

export default function Paso1() {
  return (
    <Paso
      n={1}
      clip="conectar"
      titulo="Conectar el repositorio"
      alt="Paso 1: la empresa conecta su repositorio con la GitHub App de FARO, le da acceso a un solo repositorio y elige las 12 páginas a auditar."
    />
  );
}
