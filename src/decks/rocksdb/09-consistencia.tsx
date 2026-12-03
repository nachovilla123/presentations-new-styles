import { Step, type SlideMeta } from '../../deck';
import { C, Feature, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Consistencia local', seccion: 'Consistencia y disponibilidad', steps: 3 };

export default function Consistencia() {
  return (
    <Slide kicker="Consistencia y disponibilidad" title="Consistencia local" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.6vw', marginTop: '2.6vw' }}>
        <Step at={1} effect="rise">
          <Feature title="Snapshot" color={C.ram}>
            Nos permite leer el estado de la base en un momento determinado.
          </Feature>
        </Step>
        <Step at={2} effect="rise">
          <Feature title="Atomicidad" color={C.accent}>
            WriteBatch aplica varias escrituras juntas.
          </Feature>
        </Step>
        <Step at={3} effect="rise">
          <Feature title="Concurrencia" color={C.disk}>
            Las transacciones permiten controlar conflictos entre operaciones simultáneas.
          </Feature>
        </Step>
      </div>
    </Slide>
  );
}
