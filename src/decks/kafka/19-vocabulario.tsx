import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';

export const meta: SlideMeta = { title: 'Vocabulario del repo', seccion: 'Operación', steps: 5, transition: 'slide' };

const TERMS = [
  { tag: 'DLQ', title: 'Dead-letter', body: 'Topic donde van los mensajes que no se pudieron procesar, para revisarlos sin trabar el flujo. Acá: events.v1.dlq.*', effect: 'drop' },
  { tag: 'LAG', title: 'Lag', body: 'Distancia entre el último offset de la partición y el commiteado por el group. Mide cuán atrasado va.', effect: 'rise' },
  { tag: 'eachMessage', title: 'vs eachBatch', body: 'Si eachMessage lanza error, kafkajs reintenta ese mensaje y la partición se traba: por eso el registry atrapa todo.', effect: 'left' },
  { tag: 'MULTITENENCIA', title: 'Shared vs dedicated', body: 'Topic compartido por todos los clientes vs topic propio de un cliente: aísla el volumen, no cambia el contenido.', effect: 'right' },
  { tag: 'FAN-OUT', title: 'Fan-out por group', body: 'Varios groups leyendo los mismos datos a la vez, cada uno a lo suyo y con sus propios offsets.', effect: 'pop' },
] as const;

export default function Vocabulario() {
  return (
    <ThemedSlide theme="isometric" kicker="Concepto 14" title="Vocabulario que vas a escuchar" align="start">
      <div className="cards mt-m" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {TERMS.map((term, index) => (
          <Step key={term.tag} at={index + 1} effect={term.effect}>
            <div className="card" style={{ height: '100%' }}>
              <span className="c-tag">{term.tag}</span>
              <span className="c-title">{term.title}</span>
              <span className="c-body">{term.body}</span>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
