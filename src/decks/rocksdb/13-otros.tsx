import { Step, type SlideMeta } from '../../deck';
import { C, Feature, Mono, Tag, Slide } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Otros',
  seccion: 'Otras características',
  steps: 4,
  notes: `Backups: RocksDB trae la API BackupEngine. Es importante porque la base no se replica: si se rompe el disco y no hay backup, se pierden los datos.
Varias bases: se pueden tener varias bases embebidas en la misma aplicación. Los datos quedan separados lógicamente pero comparten recursos como el caché y el pool de threads.
Compresión: lz4, zstd, snappy, zlib y lz4_hc, y se puede elegir un algoritmo por nivel. Lo habitual es comprimir fuerte el último nivel, donde está la mayoría de los datos.
ReadOnly: se abre la base solo para lectura; como no hay escrituras que coordinar, las lecturas son más rápidas.`,
};

const ALGORITMOS = ['lz4', 'zstd', 'snappy', 'zlib', 'lz4_hc'];

export default function Otros() {
  return (
    <Slide kicker="Otras características" title="Otros" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr', gap: '1.4vw', marginTop: '2vw' }}>
        <Step at={1} effect="pop">
          <Feature title="Backups" color={C.disk}>
            Se pueden crear mediante la API <Mono color={C.disk}>BackupEngine</Mono>.
          </Feature>
        </Step>
        <Step at={2} effect="pop">
          <Feature title="Varias bases de datos" color={C.ram}>
            Embebidas dentro del mismo motor: separación lógica de los datos, compartiendo recursos como caches o pool threads.
          </Feature>
        </Step>
        <Step at={3} effect="pop">
          <Feature title="Compresión" color={C.accent}>
            <div className="chips" style={{ margin: '0.2vw 0 0.6vw' }}>
              {ALGORITMOS.map((algoritmo) => (
                <Tag key={algoritmo} style={{ fontFamily: C.mono }}>{algoritmo}</Tag>
              ))}
            </div>
            Los archivos SST del mayor nivel siempre están comprimidos.
          </Feature>
        </Step>
        <Step at={4} effect="pop">
          <Feature title="Modo ReadOnly" color={C.net}>
            Se puede abrir la base en modo ReadOnly, lo que mejora mucho los tiempos de lectura.
          </Feature>
        </Step>
      </div>
    </Slide>
  );
}
