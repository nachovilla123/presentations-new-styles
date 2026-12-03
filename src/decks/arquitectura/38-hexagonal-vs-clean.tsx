import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, CompareTable, Note, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Clean y Hexagonal: la misma idea',
  seccion: 'Arquitectura Hexagonal',
  steps: 5,
  transition: 'slide',
  notes: 'Cierre del bloque: comparar los dos diagramas que vimos. Las capas se corresponden: Entidades ≈ Dominio, Casos de uso ≈ Aplicación, Adaptadores de interfaz + Frameworks y drivers ≈ Infraestructura (adaptadores). La regla de dependencia de Clean equivale a acoplarse a contratos (puertos) mediante inversión de dependencias. Ambas buscan lo mismo: bajo acoplamiento, alta cohesión y poder probar el negocio aislado de la UI y la base de datos. (Esta tabla es una síntesis de las slides anteriores; el PDF no trae una comparación explícita.)',
};

const dot = (color: string) => <span style={{ display: 'inline-block', width: '0.8vw', height: '0.8vw', borderRadius: '50%', background: color, marginRight: '0.5vw' }} />;

const ROWS = [
  ['Núcleo', <>{dot(PALETTE.yellow)}Entidades</>, <>{dot(PALETTE.yellow)}Dominio</>],
  ['Orquestación', <>{dot(PALETTE.red)}Casos de uso</>, <>{dot(PALETTE.red)}Aplicación (casos de uso)</>],
  ['Borde', <>{dot(PALETTE.teal)}Adaptadores de interfaz · {dot(PALETTE.blue)}Frameworks y drivers</>, <>{dot(PALETTE.blue)}Infraestructura: adaptadores (HTTP, SQL, SMTP…)</>],
  ['Regla', 'Las dependencias sólo apuntan hacia adentro', 'El dominio se acopla a puertos (contratos), no a implementaciones'],
  ['Objetivo', 'Bajo acoplamiento y alta cohesión', 'Usar y probar el negocio aislado de UI y BD'],
] as const;

export default function HexagonalVsClean() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Clean vs. Hexagonal" title="Dos dibujos, una misma idea" align="start">
      <CompareTable head={['', 'Clean Architecture', 'Hexagonal']} rows={ROWS} visibleRows={step} highlight={step >= 1 ? step - 1 : undefined} />
      {step >= 5 && (
        <Note k="EN COMÚN" color={C.ok}>
          El negocio en el centro, los detalles afuera, y las dependencias siempre hacia el negocio.
        </Note>
      )}
    </ThemedSlide>
  );
}
