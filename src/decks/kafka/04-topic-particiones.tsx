import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Log, Note, Packet, Stage, useTick, type LogCell } from './parts/ui';

export const meta: SlideMeta = { title: 'Topic y particiones', seccion: 'Estructura', steps: 2, transition: 'slide' };

const KEYS = 'ABCABACBACABCAB'.split('');
const KEY_COLOR: Record<string, string> = { A: C.partitions[0], B: C.partitions[1], C: C.partitions[2] };
const KEY_PARTITION: Record<string, number> = { A: 0, B: 1, C: 2 };
const ROW_H = 13.2; // vh
const LOG_LEFT = 17; // vw
const PITCH = 3.45; // vw

export default function TopicParticiones() {
  const step = useStep();
  const isKeyed = step >= 1;
  const tick = useTick(850, isKeyed);
  const sent = Math.min(tick, KEYS.length);

  // Partition chosen for every message so far: round-robin without key, hash(key) with one.
  const rows: LogCell[][] = [[], [], []];
  KEYS.slice(0, sent).forEach((key, index) => {
    const partition = isKeyed ? KEY_PARTITION[key] : index % 3;
    rows[partition].push({ id: index, label: String(index + 1), color: KEY_COLOR[key], isGlowing: index === sent - 1 });
  });
  const lastIndex = sent - 1;
  const lastKey = KEYS[lastIndex];
  const lastPartition = lastIndex < 0 ? 0 : isKeyed ? KEY_PARTITION[lastKey] : lastIndex % 3;
  const lastSlot = lastIndex < 0 ? 0 : rows[lastPartition].length - 1;

  return (
    <ThemedSlide theme="isometric" kicker="Conceptos 02 y 03" title="Un topic = varias particiones" align="start">
      <Stage height="41vh">
        <Box label="Producer" sub={isKeyed ? 'send(key, value)' : 'send(value)'} x="0" y="14vh" w="12vw" />
        {rows.map((cells, partition) => (
          <div key={partition} style={{ position: 'absolute', left: `${LOG_LEFT}vw`, top: `${partition * ROW_H}vh` }}>
            <Log cells={cells} slots={8} cell={3} title={`partition ${partition}`} titleColor={C.partitions[partition]} />
          </div>
        ))}
        {lastIndex >= 0 && lastIndex < KEYS.length && (
          <Packet
            key={`${isKeyed}-${lastIndex}`}
            from={['12vw', '18vh']}
            to={[`${LOG_LEFT + lastSlot * PITCH + 1.5}vw`, `${lastPartition * ROW_H + 4.6}vh`]}
            color={KEY_COLOR[lastKey]}
            label={lastKey}
            duration={0.7}
          />
        )}
      </Stage>
      {step === 0 && <Note k="SIN KEY">El producer reparte en round-robin: la key A cae en cualquier partición.</Note>}
      {step === 1 && <Note k="CON KEY" color={C.ok}>hash(key) elige la partición: la misma key siempre cae en la misma. Por eso se preserva su orden.</Note>}
      {step === 2 && <Note k="ORDEN" color={C.bad}>Solo hay orden dentro de una partición (1, 4, 6… suben en cada fila). Entre particiones, ninguno.</Note>}
    </ThemedSlide>
  );
}
