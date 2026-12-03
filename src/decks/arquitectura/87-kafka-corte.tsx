import type { SlideMeta } from '../../deck';
import { SectionCut } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Extra · Apache Kafka',
  seccion: 'Kafka',
  transition: 'zoom',
  notes: 'Bloque extra: Apache Kafka, la plataforma de streaming que mezcla lo mejor de las colas (desacople, asincronismo) con un log persistente y distribuido.',
};

export default function KafkaCorte() {
  return (
    <SectionCut
      kicker="Extra"
      title="Apache Kafka"
      lead="Mensajería distribuida de baja latencia: un log donde los productores escriben y los consumidores leen a su ritmo."
      topics={['Qué es y usos', 'Arquitectura', 'Topic y partición', 'Replicación', 'Balanceo', 'Retención', 'acks']}
    />
  );
}
