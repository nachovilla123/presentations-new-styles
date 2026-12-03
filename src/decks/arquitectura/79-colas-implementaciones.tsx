import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Colas de mensajes: implementaciones',
  seccion: 'Integración · Mensajería',
  steps: 2,
  transition: 'slide',
  notes: 'Algunas implementaciones: Amazon Simple Queue Service (SQS), Azure Service Bus, RabbitMQ, ActiveMQ. ¿Apache Kafka? Lectura sugerida: https://www.cloudamqp.com/blog/when-to-use-rabbitmq-or-apache-kafka.html y el caso de uso de Softonic: https://www.cloudamqp.com/blog/softonic-userstory-rabbitmq-eventbased-communication.html. Kafka no es una cola clásica sino un log distribuido: los mensajes no se borran al consumirse y cada consumer group lleva su propio offset.',
};

const ITEMS = [
  { name: 'Amazon SQS', sub: 'Simple Queue Service · gestionado', color: PALETTE.orange },
  { name: 'Azure Service Bus', sub: 'colas y topics · gestionado', color: PALETTE.blue },
  { name: 'RabbitMQ', sub: 'broker AMQP · open source', color: PALETTE.red },
  { name: 'ActiveMQ', sub: 'broker JMS · Apache', color: PALETTE.purple },
] as const;

export default function ColasImplementaciones() {
  return (
    <ThemedSlide theme={THEME} kicker="Colas de mensajes" title="Algunas implementaciones" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.2vw', marginTop: '2vw' }}>
        {ITEMS.map((item, index) => (
          <Step key={item.name} at={1} effect="pop" delay={index * 0.12}>
            <div style={{ padding: '1.4vw 1.2vw', borderRadius: 12, border: `2px solid ${item.color}`, background: C.panel, height: '100%', boxSizing: 'border-box' }}>
              <div style={{ fontSize: '1.7vw', fontWeight: 800, color: item.color }}>{item.name}</div>
              <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim, marginTop: '0.5vw' }}>{item.sub}</div>
            </div>
          </Step>
        ))}
      </div>
      <Step at={2} effect="pop">
        <div style={{ marginTop: '3vw', display: 'inline-block', padding: '1.2vw 2vw', borderRadius: 14, border: `3px dashed ${C.accent}`, background: 'rgb(255 209 102 / 0.08)' }}>
          <div style={{ fontSize: '2.6vw', fontWeight: 800, color: C.accent }}>¿Apache Kafka?</div>
          <div style={{ fontSize: '1.3vw', marginTop: '0.4vw', maxWidth: '50vw' }}>Parecido, pero no es una cola: es un <b>log</b>. Leerlo no borra el mensaje. Lo vemos más adelante.</div>
          <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim, marginTop: '0.6vw' }}>cloudamqp.com/blog/when-to-use-rabbitmq-or-apache-kafka.html</div>
        </div>
      </Step>
    </ThemedSlide>
  );
}
