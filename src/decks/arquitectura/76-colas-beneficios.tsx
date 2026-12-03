import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Colas de mensajes: qué aportan',
  seccion: 'Integración · Mensajería',
  steps: 3,
  transition: 'slide',
  notes: 'Las colas de mensajes proporcionan la comunicación y la coordinación para aplicaciones distribuidas; pueden simplificar de forma significativa la escritura de código para aplicaciones desacopladas; mejoran el rendimiento, la fiabilidad y la escalabilidad; permiten a diferentes partes de un sistema comunicarse y procesar las operaciones de forma asíncrona; ofrecen un búfer ligero que almacena temporalmente los mensajes, y puntos de enlace (endpoints) que permiten a los componentes de software conectarse a la cola para enviar y recibir mensajes.',
};

const ITEMS = [
  { icon: '⇄', text: 'Comunicación y coordinación para aplicaciones distribuidas.' },
  { icon: '✂', text: 'Simplifican el código de aplicaciones desacopladas.' },
  { icon: '↗', text: 'Mejoran el rendimiento, la fiabilidad y la escalabilidad.' },
  { icon: '⏱', text: 'Las partes del sistema se comunican y procesan de forma asíncrona.' },
  { icon: '▤', text: 'Un búfer ligero que almacena temporalmente los mensajes.' },
  { icon: '⊕', text: 'Puntos de enlace para que los componentes envíen y reciban mensajes.' },
] as const;

const COLORS = [PALETTE.blue, PALETTE.purple, PALETTE.green, PALETTE.orange, PALETTE.yellow, PALETTE.pink] as const;

export default function ColasBeneficios() {
  return (
    <ThemedSlide theme={THEME} kicker="Colas de mensajes" title="Qué aportan" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2vw 1.6vw', marginTop: '1.8vw' }}>
        {ITEMS.map((item, index) => (
          <Step key={item.text} at={Math.floor(index / 2) + 1} effect={index % 2 ? 'right' : 'left'} delay={(index % 2) * 0.15}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2vw', padding: '1vw 1.3vw', borderRadius: 12, background: C.panel, borderLeft: `5px solid ${COLORS[index]}`, minHeight: '10vh', boxSizing: 'border-box' }}>
              <span style={{ fontSize: '2.2vw', color: COLORS[index], minWidth: '3vw', textAlign: 'center' }}>{item.icon}</span>
              <span style={{ fontSize: '1.45vw', lineHeight: 1.35 }}>{item.text}</span>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
