import { MaskWords, type SlideMeta } from '../../deck';
import { Marquee, ThemedChip, ThemedSlide } from '../../kit';
import { Catedra, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Portada', seccion: 'Diseño de Sistemas', transition: 'fade' };

export default function Portada() {
  return (
    <ThemedSlide theme={THEME} kicker="Diseño de Sistemas de Información · Clase de cierre" title={<MaskWords text="Arquitectura + Integración" delay={0.3} accentFrom={1} />}>
      <p className="sub reveal mt-m" style={{ maxWidth: '46ch' }}>
        Cómo documentar una arquitectura, cómo organizarla por dentro y cómo hacer que varios sistemas hablen entre sí.
      </p>
      <div className="chips reveal mt-m">
        <ThemedChip>4+1 y C4</ThemedChip>
        <ThemedChip>Clean y Hexagonal</ThemedChip>
        <ThemedChip>APIs</ThemedChip>
        <ThemedChip>Colas de mensajes</ThemedChip>
        <ThemedChip>Kafka</ThemedChip>
      </div>
      <div className="mt-l" style={{ opacity: 0.8 }}>
        <Marquee words={['vistas', 'contenedores', 'casos de uso', 'puertos', 'adaptadores', 'SOAP', 'REST', 'gRPC', 'GraphQL', 'colas', 'topics']} />
      </div>
      <Catedra />
    </ThemedSlide>
  );
}
