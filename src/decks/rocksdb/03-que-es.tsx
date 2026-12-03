import { Step, type SlideMeta } from '../../deck';
import { Bullet, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Qué es RocksDB', seccion: 'Historia', steps: 2 };

export default function QueEs() {
  return (
    <Slide kicker="Historia y características" title="RocksDB">
      <div style={{ marginTop: '2vw' }}>
        <Bullet>Creada en 2012 por Facebook</Bullet>
        <Bullet>Open Source, muy extensible</Bullet>
        <Bullet>Clave-valor</Bullet>
        <Step at={1} effect="rise">
          <Bullet>Persistencia en disco</Bullet>
          <Bullet>Datos ordenados por clave ⇒ también es eficiente iterar un rango de keys</Bullet>
        </Step>
        <Step at={2} effect="rise">
          <Bullet>Orientada a alta performance</Bullet>
          <Bullet>Embebida</Bullet>
        </Step>
      </div>
    </Slide>
  );
}
