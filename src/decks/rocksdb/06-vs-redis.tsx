import { Step, type SlideMeta } from '../../deck';
import { C, Slide } from './parts/ui';

export const meta: SlideMeta = { title: 'Comparación con Redis', seccion: 'Historia', steps: 3 };

const FILAS: { aspecto: string; redis: string; rocks: string; step: number }[] = [
  { aspecto: 'Tipo', redis: 'Clave-valor', rocks: 'Clave-valor', step: 0 },
  { aspecto: 'Dónde vive', redis: 'Servidor separado', rocks: 'Embebido en la app (librería)', step: 1 },
  { aspecto: 'Almacenamiento principal', redis: 'RAM', rocks: 'Disco', step: 1 },
  { aspecto: 'Tipos de dato nativos', redis: 'Strings, listas, sets, hashes…', rocks: 'Solo binarios (bytes)', step: 2 },
  { aspecto: 'Hilos', redis: 'Mono hilo', rocks: 'Multi hilo', step: 2 },
  { aspecto: 'Replicación y sharding', redis: 'Soporta', rocks: 'No soporta', step: 3 },
];

const row = { display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr' } as const;
const cell = { padding: '0.9vw 1.2vw', borderBottom: `1px solid ${C.line}`, fontSize: '1.4vw' } as const;

export default function VsRedis() {
  return (
    <Slide kicker="Historia" title="Comparación con Redis" align="start">
      <div style={{ marginTop: '2vw' }}>
        <div style={row}>
          <div style={cell} />
          <div style={{ ...cell, fontWeight: 700, color: C.ink }}>Redis</div>
          <div style={{ ...cell, fontWeight: 700, color: C.accent }}>RocksDB</div>
        </div>
        {FILAS.map((fila) => (
          <Step key={fila.aspecto} at={fila.step} effect="left" style={row}>
            <div style={{ ...cell, color: C.dim }}>{fila.aspecto}</div>
            <div style={cell}>{fila.redis}</div>
            <div style={{ ...cell, fontWeight: 600 }}>{fila.rocks}</div>
          </Step>
        ))}
      </div>
    </Slide>
  );
}
