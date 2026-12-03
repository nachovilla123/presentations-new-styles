import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { BdBullets } from './parts/bdkafka';
import { Box, C, Log, Packet, PALETTE, Stage, THEME, useTick, type LogCell, type LogPointer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: desacoplando componentes',
  seccion: 'Kafka',
  steps: 4,
  transition: 'slide',
  notes: 'Los productores y los consumidores están totalmente desacoplados: el productor solo escribe en el topic. Los consumidores lentos no impactan a los productores (el productor sigue escribiendo al mismo ritmo; el consumidor lento acumula "lag"). Permite sumar más consumidores sin impactar a los productores. Las fallas de los consumidores no impactan el sistema: el resto sigue, y el caído retoma desde su offset cuando vuelve.',
};

const ITEMS = [
  { k: 'DESACOPLADOS', text: 'El productor solo escribe en el topic; no conoce a nadie.' },
  { k: 'CONSUMIDOR LENTO', text: 'No impacta al productor: solo se atrasa.', color: PALETTE.orange },
  { k: 'MÁS CONSUMIDORES', text: 'Se suman sin tocar al productor.', color: PALETTE.green },
  { k: 'FALLAS', text: 'Si un consumidor cae, el resto sigue.', color: C.bad },
] as const;

const SLOTS = 13;

export default function KafkaDesacople() {
  const step = useStep();
  const tick = useTick(800);
  const stepTick = useTick(800, step);
  const total = 4 + tick;
  const first = Math.max(0, total - SLOTS);
  const cells: LogCell[] = Array.from({ length: total - first }, (_, index) => ({ id: first + index, label: String(first + index), color: C.partitions[0], isGlowing: first + index === total - 1 }));
  const lagA = step === 2 ? Math.min(Math.floor(stepTick * 0.7), 9) : step >= 3 ? 9 : 0;
  const isADead = step >= 4;
  const pointers: LogPointer[] = [];
  if (step >= 1) pointers.push({ at: Math.max(0, total - 1 - lagA - first), label: isADead ? 'A caído ✕' : `A · lag ${lagA}`, color: isADead ? C.bad : lagA > 0 ? PALETTE.orange : C.ok });
  if (step >= 3) pointers.push({ at: total - 1 - first, label: 'B · al día', color: PALETTE.green });
  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka" title="Desacoplando componentes" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '0.75fr 1.25fr', gap: '2vw', marginTop: '1.2vw' }}>
        <BdBullets items={ITEMS} fontSize="1.2vw" gap="0.55vw" />
        <Stage height="42vh" style={{ marginTop: 0 }}>
          <Box label="Producer" sub="1 msg cada 0,8 s · siempre" color={PALETTE.orange} x="0" y="0" w="18vw" />
          <Packet key={tick} from={['9vw', '8vh']} to={[`${(total - 1 - first) * 3.15 + 1.4}vw`, '16.5vh']} color={C.partitions[0]} duration={0.5} />
          <div style={{ position: 'absolute', left: 0, top: '12vh' }}>
            <Log cells={cells} firstOffset={first} slots={SLOTS} cell={2.7} pointers={pointers} title="topic pedidos" />
          </div>
          {step >= 1 && <Box label="Consumer A" sub={isADead ? 'caído' : lagA > 0 ? 'lento…' : 'leyendo'} color={lagA > 0 ? PALETTE.orange : C.ok} x="0" y="31vh" w="17vw" isDead={isADead} />}
          {step >= 3 && <Box label="Consumer B" sub="nuevo, sin tocar al producer" color={PALETTE.green} x="20vw" y="31vh" w="19vw" />}
        </Stage>
      </div>
    </ThemedSlide>
  );
}
