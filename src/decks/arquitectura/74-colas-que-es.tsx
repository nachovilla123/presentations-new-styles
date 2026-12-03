import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Hi } from './parts/apis-colas';
import { msgColor, QueueTube } from './parts/colas-diagrama';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Colas de mensajes: qué son',
  seccion: 'Integración · Mensajería',
  steps: 3,
  transition: 'slide',
  notes: 'Una cola de mensajes es una forma de comunicación asíncrona de servicio a servicio, que se usa generalmente en arquitecturas de microservicios y sin servidor. Los mensajes se almacenan en la cola hasta que se procesan y eliminan; cada mensaje se procesa una sola vez, por un solo consumidor. Sirven para desacoplar procesos pesados, acumular trabajo y clasificar cargas de trabajo. Los mensajes suelen ser pequeños: solicitudes, respuestas, mensajes de error o, sencillamente, datos. Un componente llamado productor añade el mensaje a la cola; queda almacenado hasta que otro componente, el consumidor, lo recupera y hace algo con él.',
};

const BLOCKS = [
  <>Comunicación <Hi>asíncrona</Hi> de servicio a servicio, típica de <Hi>microservicios</Hi> y arquitecturas <Hi>sin servidor</Hi>.</>,
  <>Los mensajes <Hi>se almacenan</Hi> hasta que se procesan y eliminan. Cada uno lo procesa <Hi>una sola vez, un solo consumidor</Hi>.</>,
  <>Sirven para <Hi>desacoplar</Hi> procesos pesados, <Hi>acumular</Hi> trabajo y <Hi>clasificar</Hi> cargas de trabajo.</>,
];

export default function ColasQueEs() {
  const tick = useTick(1400);
  const ids = [tick, tick + 1, tick + 2];
  return (
    <ThemedSlide theme={THEME} kicker="Colas de mensajes" title="Productor → cola → consumidor" align="start">
      <Stage height="16vh">
        <Box label="Productor" sub="añade" color={PALETTE.teal} x="0" y="2vh" w="15%" h="10vh" />
        <QueueTube ids={ids} x="28%" y="2.5vh" w="44%" h="9vh" />
        <Box label="Consumidor" sub="recupera y procesa" color={PALETTE.blue} x="85%" y="2vh" w="15%" h="10vh" />
        <Packet key={`in-${tick}`} from={['15%', '50%']} to={['28%', '50%']} color={msgColor(tick + 3)} duration={0.7} delay={0.5} />
        <Packet key={`out-${tick}`} from={['72%', '50%']} to={['85%', '50%']} color={msgColor(tick - 1)} duration={0.7} />
      </Stage>
      <div style={{ display: 'grid', gap: '1.1vw', marginTop: '2vw' }}>
        {BLOCKS.map((block, index) => (
          <Step key={index} at={index + 1} effect="left" isDimmedWhenPast>
            <div style={{ display: 'flex', gap: '1vw', alignItems: 'baseline', fontSize: '1.5vw', lineHeight: 1.4 }}>
              <span style={{ fontFamily: C.mono, fontWeight: 700, color: C.accent, fontSize: '1.1vw' }}>0{index + 1}</span>
              <span>{block}</span>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
