import { Step, type SlideMeta } from '../../deck';
import { Bullet, C, Mono, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Caso de uso: Ethrex', seccion: 'Caso de uso', steps: 2 };

export default function CasoDeUso() {
  return (
    <Slide kicker="Caso de uso" title="Ethrex" align="start">
      <p className="sub" style={{ fontFamily: 'var(--font-body)', marginTop: '0.6vw' }}>
        Cliente de ejecución de Ethereum · <Mono>github.com/lambdaclass/ethrex</Mono>
      </p>
      <div style={{ marginTop: '1.6vw', fontSize: '1.4vw', color: C.dim }}>Usa RocksDB para:</div>
      <Bullet>Cachear bloques.</Bullet>
      <Step at={1} effect="rise">
        <Bullet color={C.ram}>Cachear tries (evitar recorrer el trie): cuentas, bytecode y storage de contratos.</Bullet>
        <Bullet color={C.disk}>Reconstruir el estado de cuentas de Ethereum con snapshots en archivos SST.</Bullet>
      </Step>
      <Step at={2} effect="rise">
        <Bullet color={C.accent}>RocksDB compaction para optimizar el espacio en disco.</Bullet>
      </Step>
    </Slide>
  );
}
