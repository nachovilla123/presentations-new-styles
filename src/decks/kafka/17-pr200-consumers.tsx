import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Packet, Stage, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'PR #200 · un consumer por cliente', seccion: 'Los PRs', steps: 3, transition: 'slide' };

const SPECS = [
  { name: 'shared', group: 'G', topics: '8 topics *.shared', start: 'desde el commit del group', color: C.partitions[0] },
  { name: 'acme', group: 'G.acme', topics: 'todos los *.acme', start: 'fromBeginning: true', color: C.partitions[1] },
  { name: 'globex', group: 'G.globex', topics: 'todos los *.globex', start: 'fromBeginning: true', color: C.partitions[2] },
] as const;

export default function Pr200Consumers() {
  const step = useStep();
  const tick = useTick(1000, step);

  return (
    <ThemedSlide theme="isometric" kicker="PR #200 · pro-285" title="warehouse-writer: N + 1 consumers" align="start">
      <Stage height="34vh">
        <Box label="KafkaConsumerRegistry" sub="buildConsumerSpecs() al arrancar" color={C.accent} x="0" y="0" w="100%" h="5.5vh" style={{ padding: '0.4vw 0.8vw' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: '8vh', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.4vw' }}>
          {SPECS.map((spec, index) => {
            return (
              <Step key={spec.name} at={index === 0 ? 0 : index} effect="pop">
                <div className="card" style={{ borderTopColor: spec.color }}>
                  <span className="c-tag" style={{ color: spec.color }}>consumer {spec.name}</span>
                  <span className="c-body"><b>group:</b> {spec.group}</span>
                  <span className="c-body"><b>topics:</b> {spec.topics}</span>
                  <span className="c-body"><b>lectura:</b> {spec.start}</span>
                </div>
              </Step>
            );
          })}
        </div>
        {[0, 1, 2].map((index) => index > step ? null : <Packet key={`${tick}-${index}`} from={[`${index * 33 + 13}%`, '6vh']} to={[`${index * 33 + 13}%`, '14vh']} color={SPECS[index].color} duration={0.8} delay={index * 0.2} />)}
        <Step at={3} effect="rise" style={{ position: 'absolute', left: 0, right: 0, top: '24vh' }}>
          <div style={{ padding: '0.7vw 1.1vw', border: `2px dashed ${C.accent}`, borderRadius: 10, fontFamily: C.mono, fontSize: '1.15vw', color: C.accent }}>⟳ cada 5 min: listTopics() → si cambia el set de topics de un cliente, reinicia SOLO ese consumer (pausa · vacía buffer · commit · desconecta · arranca)</div>
        </Step>
      </Stage>
      {step === 0 && <Note k="SHARED">Un consumer para los topics .shared, con el group G. Usa kafkajs directo: Nest solo corre un consumer por microservicio.</Note>}
      {step === 1 && <Note k="DEDICADOS" color={C.partitions[1]}>Un consumer más por cliente dedicado, con su propio group G.&lt;clientId&gt;. Como son groups distintos, cada uno tiene su offset, su ritmo y su buffer.</Note>}
      {step === 2 && <Note k="NUEVO CLIENTE" color={C.partitions[2]}>Un cliente sin topics todavía no tiene consumer: aparece cuando aparece su primer topic (fromBeginning: true no se pierde nada).</Note>}
      {step === 3 && <Note k="REFRESCO" color={C.accent}>Es un «mini rebalance» provocado a mano, porque kafkajs solo se suscribe a topics que existen en el subscribe().</Note>}
    </ThemedSlide>
  );
}
