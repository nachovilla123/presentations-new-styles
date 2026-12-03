import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, Stage, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Rebalance y heartbeat', seccion: 'Garantías', steps: 2, transition: 'slide' };

const SESSION_TIMEOUT = 6; // ticks without heartbeat before the consumer is considered dead
const CONSUMER: [string, string] = ['16vw', '11vh'];
const BROKER: [string, string] = ['70vw', '11vh'];

export default function Rebalance() {
  const step = useStep();
  const tick = useTick(800, step);
  const cycle = tick % 14;

  // step 0: heartbeats every tick · step 1: a slow flush blocks them · step 2: the flush calls heartbeat() while it works
  const isFlushing = step >= 1 && cycle >= 1;
  const sendsHeartbeat = step === 0 || step === 2 ? cycle % 2 === 0 : cycle < 2;
  const silence = step === 1 ? Math.max(0, cycle - 1) : step === 2 ? cycle % 2 : 0;
  const isExpelled = step === 1 && silence >= SESSION_TIMEOUT;
  const barPercent = Math.min(100, (silence / SESSION_TIMEOUT) * 100);

  return (
    <ThemedSlide theme="isometric" kicker="Concepto 09" title="Heartbeat: «sigo vivo»" align="start">
      <Stage height="32vh">
        <Box label="Consumer" sub={isExpelled ? 'expulsado ✕' : isFlushing ? 'procesando un lote…' : 'consumiendo'} color={isExpelled ? C.bad : C.accent} x="0" y="6vh" w="20vw" isDead={isExpelled} />
        <Box label="Group coordinator" sub={`sessionTimeout`} color={C.partitions[0]} x="64vw" y="6vh" w="22vw" />
        {!isExpelled && sendsHeartbeat && <Packet key={tick} from={CONSUMER} to={BROKER} color={C.ok} label="♥" duration={0.7} />}
        <div style={{ position: 'absolute', left: '24vw', top: '19vh', width: '36vw', fontFamily: C.mono, fontSize: '1vw' }}>
          <div style={{ color: C.dim, marginBottom: '0.3vw' }}>tiempo sin heartbeat</div>
          <div style={{ height: '1vw', background: C.panel, borderRadius: 5 }}>
            <div style={{ width: `${barPercent}%`, height: '100%', background: barPercent > 66 ? C.bad : C.accent, borderRadius: 5, transition: 'width 0.5s' }} />
          </div>
        </div>
        {isExpelled && (
          <div style={{ position: 'absolute', left: '28vw', top: '0', padding: '0.6vw 1.2vw', borderRadius: 8, background: C.bad, color: '#fff', fontFamily: C.mono, fontWeight: 700, fontSize: '1.2vw' }}>⟳ REBALANCE · el lote se reprocesa</div>
        )}
      </Stage>
      {step === 0 && <Note k="LATIDOS">Cada consumer manda heartbeats. Si dejan de llegar dentro del sessionTimeout, se lo considera muerto y se reasignan sus particiones.</Note>}
      {step === 1 && <Note k="LOTE LENTO" color={C.bad}>Si procesás un lote demasiado tiempo sin heartbeat, te expulsan: hay rebalance y el lote se reprocesa.</Note>}
      {step === 2 && <Note k="EN EL REPO" color={C.ok}>BatchBuffer guarda el heartbeat que kafkajs entrega en eachMessage y lo llama antes de commitear, para no ser expulsado en un flush lento.</Note>}
    </ThemedSlide>
  );
}
