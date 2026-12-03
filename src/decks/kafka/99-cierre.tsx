import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';

export const meta: SlideMeta = { title: 'Cierre', seccion: 'Kafka', transition: 'curtain' };

export default function Cierre() {
  return (
    <ThemedSlide theme="isometric" kicker="Para llevarte" title="Un log, groups con su offset, y dedup">
      <ul className="sub mt-m" style={{ fontFamily: 'var(--font-body)', lineHeight: 1.7, paddingLeft: '1.2em' }}>
        <li>Kafka no borra al leer: cada group lleva su propio puntero.</li>
        <li>El orden y el paralelismo viven en la partición.</li>
        <li>Procesar y después commitear = at-least-once; el dedup token cierra el círculo.</li>
        <li>Publisher y ww tienen que coincidir en la lista de clientes dedicados.</li>
      </ul>
    </ThemedSlide>
  );
}
