import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, Stage, useTick, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = { title: 'Consumer groups', seccion: 'Consumers', steps: 4, transition: 'slide' };

const PARTITIONS = 3;
const CONSUMER_COLORS = ['#ffd166', '#7affc9', '#ff9e64', '#9ad1ff'];
/** Consumers alive at each step (ids are 1-based). Consumer 2 dies at the last step. */
const ALIVE_BY_STEP: readonly (readonly number[])[] = [[1], [1, 2], [1, 2, 3], [1, 2, 3, 4], [1, 3, 4]];
const PART_TOP = [4, 36, 68]; // % of stage
const CONS_TOP = [0, 26, 52, 78];

/** Range assignment: consecutive partitions go to the same consumer when there are fewer consumers than partitions. */
function assign(alive: readonly number[]): number[] {
  return Array.from({ length: PARTITIONS }, (_, partition) => alive[Math.floor((partition * alive.length) / PARTITIONS)]);
}

const NOTES = [
  'Un solo consumer del group lee las 3 particiones.',
  'Entra otro consumer con el mismo groupId: Kafka reparte las particiones (rebalance).',
  '3 consumers, 3 particiones: una para cada uno. Es el máximo paralelismo posible.',
  'El cuarto consumer queda ocioso: cada partición la lee UN solo consumer del group.',
  'Un consumer cae: Kafka reasigna sus particiones a los que quedan. Otro rebalance.',
] as const;

export default function ConsumerGroups() {
  const step = Math.min(useStep(), 4);
  const [isRebalancing, setIsRebalancing] = useState(false);
  const tick = useTick(900, step);

  useEffect(() => {
    if (step === 0) return;
    setIsRebalancing(true);
    const id = setTimeout(() => setIsRebalancing(false), 1300);
    return () => clearTimeout(id);
  }, [step]);

  const alive = ALIVE_BY_STEP[step];
  const owner = assign(alive);
  const deadConsumer = step === 4 ? 2 : null;

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 06" title="Consumer group: se reparten las particiones" align="start">
      <Stage height="37vh">
        <WireLayer>
          {owner.map((consumer, partition) => (
            <Wire key={partition} x1={22} y1={PART_TOP[partition] + 12} x2={62} y2={CONS_TOP[consumer - 1] + 9.5} color={CONSUMER_COLORS[consumer - 1]} isActive={!isRebalancing} />
          ))}
        </WireLayer>
        {PART_TOP.map((top, partition) => (
          <Box key={partition} label={`Partition ${partition}`} sub="topic events" color={C.partitions[partition]} x="0" y={`${top}%`} w="21%" h="9vh" isDim={isRebalancing} />
        ))}
        {[1, 2, 3, 4].map((id) => {
          const isDead = id === deadConsumer;
          const isIdle = !isDead && alive.includes(id) && !owner.includes(id);
          const isHere = alive.includes(id) || isDead;
          const partitions = owner.flatMap((consumer, partition) => (consumer === id ? [`P${partition}`] : []));
          return (
            <Box
              key={id}
              label={`Consumer ${id}`}
              sub={isDead ? 'caído ✕' : isIdle ? 'ocioso · sin partición' : isHere ? partitions.join(' + ') : '—'}
              color={CONSUMER_COLORS[id - 1]}
              x="62%"
              y={`${CONS_TOP[id - 1]}%`}
              w="24%"
              h="7vh"
              isDead={isDead}
              isDim={!isHere || isIdle}
              style={{ visibility: isHere ? 'visible' : 'hidden' }}
            />
          );
        })}
        {!isRebalancing && owner.map((consumer, partition) => (
          <Packet key={`${tick}-${partition}`} from={['22%', `${PART_TOP[partition] + 12}%`]} to={['62%', `${CONS_TOP[consumer - 1] + 9.5}%`]} color={C.partitions[partition]} duration={0.8} delay={partition * 0.15} />
        ))}
        {isRebalancing && step > 0 && (
          <div style={{ position: 'absolute', left: '36%', top: '40%', padding: '0.6vw 1.2vw', borderRadius: 8, background: C.accent, color: '#0f1626', fontFamily: C.mono, fontWeight: 700, fontSize: '1.3vw', zIndex: 6 }}>⟳ REBALANCE</div>
        )}
        <div style={{ position: 'absolute', right: 0, bottom: '-1vw', fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>groupId: ww-group</div>
      </Stage>
      <Note k="GROUP" color={step === 4 ? C.bad : C.accent}>{NOTES[step]}</Note>
    </ThemedSlide>
  );
}
