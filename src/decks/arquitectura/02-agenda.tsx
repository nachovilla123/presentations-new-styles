import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Agenda', seccion: 'Diseño de Sistemas', steps: 3, transition: 'slide' };

const BLOCKS = [
  { tag: '01', title: 'Documentar una arquitectura', body: 'Modelo 4+1 y Modelo C4: mirar el mismo sistema desde distintas vistas y niveles de zoom.', effect: 'left' },
  { tag: '02', title: 'Clean Architecture', body: 'Capas, regla de dependencias y su prima: la arquitectura hexagonal (puertos y adaptadores).', effect: 'rise' },
  { tag: '03', title: 'Integración de sistemas', body: 'APIs (SOAP, REST, gRPC, GraphQL), colas de mensajes, base de datos compartida y Apache Kafka.', effect: 'right' },
] as const;

export default function Agenda() {
  return (
    <ThemedSlide theme={THEME} kicker="Hoy vemos" title="Tres bloques" align="start">
      <div className="cards mt-m" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {BLOCKS.map((block, index) => (
          <Step key={block.tag} at={index + 1} effect={block.effect}>
            <div className="card" style={{ height: '100%' }}>
              <span className="c-tag">{block.tag}</span>
              <span className="c-title">{block.title}</span>
              <span className="c-body">{block.body}</span>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
