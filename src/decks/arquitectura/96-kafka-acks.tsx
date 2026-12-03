import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Toggle } from './parts/bdkafka';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Kafka: confirmación al productor',
  seccion: 'Kafka',
  steps: 2,
  transition: 'slide',
  notes: 'acks=0 (none): el productor escribe en el líder y no espera confirmación; es lo más rápido pero puede perder mensajes sin enterarse. acks=1 (leader): espera la confirmación del líder; si el líder cae antes de que las seguidoras copien, el mensaje confirmado se pierde. acks=-1 / all: el líder escribe, las seguidoras copian y confirman, y recién ahí el líder confirma al productor. "More safety, more latency": más seguridad, más latencia. Los botones permiten cambiar el modo en vivo.',
};

type Acks = '0' | '1' | 'all';
interface Mode { cycle: number; events: string[]; latency: number; safety: number; risk: string; ackPhase: number }
const MODES: Record<Acks, Mode> = {
  '0': { cycle: 4, ackPhase: -1, latency: 8, safety: 10, events: ['① write al líder', 'el productor no espera: ya siguió'], risk: 'Puede perderse y el productor ni se entera.' },
  '1': { cycle: 5, ackPhase: 1, latency: 40, safety: 50, events: ['① write al líder', '② ack del líder', 'las seguidoras copian después'], risk: 'Si el líder cae antes de replicar, se pierde aunque hubo ack.' },
  all: { cycle: 6, ackPhase: 3, latency: 85, safety: 100, events: ['① write al líder', '② el líder replica', '③ ack de las seguidoras', '④ ack al productor'], risk: 'Ya está en las seguidoras: no se pierde.' },
};
const BROKER_Y = [0, 11.5, 23]; // vh

export default function KafkaAcks() {
  const step = useStep();
  const [acks, setAcks] = useState<Acks>('0');
  useEffect(() => setAcks(step >= 2 ? 'all' : step >= 1 ? '1' : '0'), [step]);
  const mode = MODES[acks];
  const tick = useTick(800, acks);
  const phase = tick % mode.cycle;
  const isAcked = mode.ackPhase >= 0 && phase > mode.ackPhase;
  const replicatePhase = acks === 'all' ? 1 : acks === '1' ? 2 : -1;
  const eventIndex = acks === '0' ? Math.min(phase, 1) : acks === '1' ? Math.min(phase, 2) : Math.min(phase, 3);
  const followersHave = replicatePhase >= 0 && phase > replicatePhase;

  return (
    <ThemedSlide theme={THEME} kicker="Apache Kafka" title="Confirmación al productor" align="start">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2vw', marginTop: '1vw' }}>
        <Toggle<Acks> options={[{ id: '0', label: 'acks=0 (none)', color: C.bad }, { id: '1', label: 'acks=1 (leader)', color: PALETTE.orange }, { id: 'all', label: 'acks=-1 (all)', color: C.ok }]} value={acks} onChange={setAcks} />
        <span style={{ marginLeft: 'auto', fontStyle: 'italic', fontSize: '1.2vw', color: C.accent }}>“More safety, more latency”</span>
      </div>
      <Stage height="33vh">
        <Box label="Producer" sub={acks === '0' ? 'no espera' : isAcked ? '✓ confirmado' : 'esperando…'} color={isAcked ? C.ok : PALETTE.orange} x="0" y="11vh" w="15%" />
        {['Broker 1 · Leader', 'Broker 2 · Follower', 'Broker 3 · Follower'].map((name, index) => {
          const has = index === 0 ? phase >= 1 : followersHave;
          return <Box key={name} label={name} sub={has ? 'tiene el mensaje ✓' : '—'} color={PALETTE.green} x="34%" y={`${BROKER_Y[index]}vh`} w="24%" isDim={index > 0 && !has} />;
        })}
        {phase === 0 && <Packet key={`w${tick}`} from={['15%', '14vh']} to={['34%', '3vh']} color={PALETTE.orange} label="1" duration={0.7} />}
        {phase === replicatePhase && [1, 2].map((index) => <Packet key={`r${tick}${index}`} from={['58%', '3vh']} to={['58%', `${BROKER_Y[index] + 3}vh`]} color={PALETTE.green} label={acks === 'all' ? '2' : ''} duration={0.7} />)}
        {acks === 'all' && phase === 2 && [1, 2].map((index) => <Packet key={`f${tick}${index}`} from={['34%', `${BROKER_Y[index] + 3}vh`]} to={['34%', '4vh']} color={C.ok} label="3" duration={0.7} />)}
        {phase === mode.ackPhase && <Packet key={`a${tick}`} from={['34%', '4vh']} to={['15%', '14vh']} color={C.ok} label={acks === 'all' ? '4' : '2'} duration={0.7} />}
        <div style={{ position: 'absolute', left: '64%', top: 0, width: '36%' }}>
          {mode.events.map((event, index) => (
            <div key={event} style={{ padding: '0.35vw 0', fontFamily: C.mono, fontSize: '1.1vw', color: index === eventIndex ? C.accent : '#fff', opacity: index === eventIndex ? 1 : index < eventIndex ? 0.5 : 0.25, transition: 'all 0.3s' }}>{event}</div>
          ))}
          {[['latencia', mode.latency, PALETTE.orange], ['seguridad', mode.safety, C.ok]].map(([label, value, color]) => (
            <div key={label as string} style={{ display: 'flex', alignItems: 'center', gap: '0.8vw', marginTop: '0.8vw', fontFamily: C.mono, fontSize: '1vw' }}>
              <span style={{ width: '7vw' }}>{label}</span>
              <div style={{ flex: 1, height: '0.9vw', background: C.panel, borderRadius: 4 }}>
                <div style={{ width: `${value}%`, height: '100%', background: color as string, borderRadius: 4, transition: 'width 0.6s' }} />
              </div>
            </div>
          ))}
        </div>
      </Stage>
      <Note k="¿Y SI EL LÍDER CAE JUSTO DESPUÉS?" color={acks === 'all' ? C.ok : acks === '1' ? PALETTE.orange : C.bad}>{mode.risk}</Note>
    </ThemedSlide>
  );
}
