import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Btn } from './parts/apis-colas';
import { msgColor } from './parts/colas-diagrama';
import { Box, C, Note, Packet, PALETTE, Stage, THEME, useTick, Wire, WireLayer } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Modo de transmisión: cola o topic',
  seccion: 'Integración · Mensajería',
  steps: 2,
  transition: 'slide',
  notes: 'Modo de transmisión. Cola (punto a punto): cada mensaje lo procesa un solo consumidor; varios consumidores se reparten el trabajo. Topic (publicación/suscripción): cada mensaje se copia a todos los suscriptores, que lo procesan de forma independiente. Paso 1 muestra cola, paso 2 topic; los botones permiten alternar libremente.',
};

type Mode = 'cola' | 'topic';
const TOPS = [0, 37, 74] as const;
const COLORS = [PALETTE.blue, PALETTE.purple, PALETTE.green] as const;

export default function ColasColaVsTopic() {
  const step = useStep();
  const [mode, setMode] = useState<Mode>('cola');
  useEffect(() => { setMode(step >= 2 ? 'topic' : 'cola'); }, [step]);
  const tick = useTick(1500, mode);
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => { setCounts([0, 0, 0]); }, [mode]);
  useEffect(() => {
    if (tick === 0) return;
    setCounts((current) => current.map((value, index) => (mode === 'topic' || tick % 3 === index ? value + 1 : value)));
  }, [tick, mode]);

  const isTopic = mode === 'topic';
  const targets = isTopic ? [0, 1, 2] : [tick % 3];
  const accent = isTopic ? PALETTE.pink : C.accent;

  return (
    <ThemedSlide theme={THEME} kicker="Modo de transmisión" title="¿Cola o Topic?" align="start">
      <div style={{ display: 'flex', gap: '0.7vw', marginTop: '1vw' }}>
        <Btn isActive={!isTopic} onClick={() => setMode('cola')}>Cola · punto a punto</Btn>
        <Btn isActive={isTopic} color={PALETTE.pink} onClick={() => setMode('topic')}>Topic · publicación/suscripción</Btn>
      </div>
      <Stage height="34vh">
        <WireLayer>
          <Wire x1={16} y1={50} x2={34} y2={50} color={PALETTE.teal} />
          {TOPS.map((top, index) => (
            <Wire key={top} x1={58} y1={50} x2={72} y2={top + 13} color={COLORS[index]} isActive={targets.includes(index)} />
          ))}
        </WireLayer>
        <Box label="Productor" color={PALETTE.teal} x="0" y="38%" w="16%" h="8vh" />
        <Box label={isTopic ? 'Topic' : 'Cola'} sub={isTopic ? 'copia a todos' : 'uno por mensaje'} color={accent} x="34%" y="36%" w="24%" h="9vh" />
        {TOPS.map((top, index) => (
          <Box key={top} label={`${isTopic ? 'Suscriptor' : 'Consumidor'} ${index + 1}`} sub={`recibió ${counts[index]}`} color={COLORS[index]} x="72%" y={`${top}%`} w="26%" h="8vh" />
        ))}
        <Packet key={`in-${mode}-${tick}`} from={['16%', '50%']} to={['34%', '50%']} color={msgColor(tick)} label={`m${tick}`} duration={0.6} />
        {targets.map((index) => (
          <Packet key={`out-${mode}-${tick}-${index}`} from={['58%', '50%']} to={['72%', `${TOPS[index] + 13}%`]} color={msgColor(tick)} label={`m${tick}`} duration={0.7} delay={0.65} />
        ))}
      </Stage>
      <Note k={isTopic ? 'TOPIC' : 'COLA'} color={accent}>
        {isTopic
          ? 'Cada mensaje llega a todos los suscriptores: cada uno lo procesa a su manera.'
          : 'Cada mensaje lo procesa un solo consumidor: se reparten el trabajo.'}
      </Note>
    </ThemedSlide>
  );
}
