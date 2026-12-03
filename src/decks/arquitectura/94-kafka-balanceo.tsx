import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Toggle } from './parts/bdkafka';
import { Box, C, Log, Note, Packet, PALETTE, Stage, THEME, useTick, type LogCell } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: balanceo',
  seccion: 'Kafka',
  steps: 2,
  transition: 'slide',
  notes: 'Los productores usan una estrategia para asignar cada mensaje a una partición; es importante balancear la carga de mensajes en los brokers. Estrategias (las especifica el productor): sin clave de mensaje, modo round robin; con clave, hash(clave) % cantidad de particiones del topic. Al usar una clave, Kafka garantiza un orden estricto de los mensajes en la partición. La clave puede ser la identificación del dispositivo, del camión, del sensor, etc.: todos los mensajes con la misma clave terminan en la misma partición, estrictamente ordenada. Los botones permiten alternar las dos estrategias en vivo.',
};

type Mode = 'rr' | 'hash';
const KEYS = ['camión-1', 'camión-2', 'camión-1', 'camión-3', 'camión-2', 'camión-1', 'camión-3', 'camión-3', 'camión-2', 'camión-1', 'camión-2', 'camión-3'];
const KEY_COLOR: Record<string, string> = { 'camión-1': PALETTE.orange, 'camión-2': PALETTE.pink, 'camión-3': PALETTE.blue };
const KEY_HASH: Record<string, number> = { 'camión-1': 7, 'camión-2': 3, 'camión-3': 11 }; // toy hash values
const ROW_H = 11; // vh
const LOG_LEFT = 24; // vw
const PITCH = 3.25; // vw

export default function KafkaBalanceo() {
  const step = useStep();
  const [mode, setMode] = useState<Mode>('rr');
  useEffect(() => setMode(step >= 1 ? 'hash' : 'rr'), [step]);
  const tick = useTick(900, mode);
  const sent = Math.min(tick, KEYS.length);
  const partitionOf = (key: string, index: number) => (mode === 'hash' ? KEY_HASH[key] % 3 : index % 3);

  const rows: LogCell[][] = [[], [], []];
  const seen: Record<string, number> = {};
  KEYS.slice(0, sent).forEach((key, index) => {
    seen[key] = (seen[key] ?? 0) + 1;
    rows[partitionOf(key, index)].push({ id: index, label: `${key.slice(-1)}·${seen[key]}`, color: KEY_COLOR[key], isGlowing: index === sent - 1 });
  });
  const last = sent - 1;
  const lastKey = KEYS[Math.max(0, last)];
  const lastPartition = partitionOf(lastKey, Math.max(0, last));
  const lastSlot = last < 0 ? 0 : rows[lastPartition].length - 1;

  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka" title="Balanceo" align="start">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5vw', marginTop: '1vw' }}>
        <Toggle<Mode> options={[{ id: 'rr', label: 'sin clave · round robin', color: PALETTE.yellow }, { id: 'hash', label: 'con clave · hash(clave) % 3', color: PALETTE.green }]} value={mode} onChange={setMode} />
        <span style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>
          {last >= 0 && (mode === 'hash' ? <>hash("{lastKey}") % 3 = {KEY_HASH[lastKey]} % 3 = <b style={{ color: C.accent }}>{lastPartition}</b></> : <>mensaje {last + 1} → {last} % 3 = <b style={{ color: C.accent }}>{lastPartition}</b></>)}
        </span>
      </div>
      <Stage height="36vh">
        <Box label="Producer" sub={mode === 'hash' ? 'send(clave, valor)' : 'send(valor)'} color={PALETTE.purple} x="0" y="11vh" w="15vw" />
        {rows.map((cells, partition) => (
          <div key={partition} style={{ position: 'absolute', left: `${LOG_LEFT}vw`, top: `${partition * ROW_H}vh` }}>
            <Log cells={cells} slots={12} cell={2.8} title={`partition ${partition}`} titleColor={C.partitions[partition]} />
          </div>
        ))}
        {last >= 0 && sent <= KEYS.length && tick <= KEYS.length && (
          <Packet key={`${mode}-${last}`} from={['15vw', '15vh']} to={[`${LOG_LEFT + lastSlot * PITCH + 1.4}vw`, `${lastPartition * ROW_H + 5}vh`]} color={KEY_COLOR[lastKey]} label={lastKey.slice(-1)} duration={0.6} />
        )}
      </Stage>
      {step === 0 && <Note k="ROUND ROBIN">Sin clave, el productor reparte parejo. Pero los mensajes del camión 1 quedan desparramados.</Note>}
      {step === 1 && <Note k="CON CLAVE" color={PALETTE.green}>Misma clave → misma partición. La clave puede ser el id del camión, del dispositivo o del sensor.</Note>}
      {step === 2 && <Note k="ORDEN ESTRICTO" color={C.accent}>Con clave, Kafka garantiza el orden de cada camión: 1·1, 1·2, 1·3… en su partición.</Note>}
    </ThemedSlide>
  );
}
