import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, FlipCard, Hint, P, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Errores típicos', seccion: 'Evento a evento', transition: 'zoom' };

const ERRORS = [
  ['Leer TPS = 18 como «sale en 18 minutos»', 'Es una hora del reloj: sale al minuto 18. Si T = 14, faltan 4.'],
  ['Pensar que NS = 1 es «uno esperando»', 'NS cuenta a todos: atendidos + en fila. NS = 1 es solo el del puesto.'],
  ['Usar el IA antes de que ocurra la llegada', 'El IA se sortea cuando ocurre la llegada, para calcular la siguiente.'],
  ['Poner «2 puestos» como variable de control', 'El control es N (cantidad de puestos): hay varios valores para probar.'],
  ['Confundir estado con «cosas que pasan»', 'El estado es una cantidad que sube y baja; llegada y salida son los eventos que la modifican.'],
  ['Anotar una salida cuando llega alguien y el puesto está ocupado', 'No se puede: el TA se conoce recién cuando empieza la atención.'],
  ['Olvidar el vaciamiento', 'Sin vaciamiento, STS − STLL no da la permanencia: todos los que entraron tienen que salir.'],
  ['Romper el empate a favor de la salida', 'Si TPLL = TPS, gana la llegada (así está en el diagrama).'],
] as const;

export default function Errores() {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const toggle = (index: number) => setOpen((current) => {
    const next = new Set(current);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });

  return (
    <ThemedSlide theme={THEME} kicker={`Errores típicos · ${open.size}/${ERRORS.length} vistos`} title="¿Dónde está el error?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8vw', marginTop: '1.4vw' }}>
        {ERRORS.map(([wrong, right], index) => (
          <FlipCard
            key={wrong}
            isOpen={open.has(index)}
            onToggle={() => toggle(index)}
            color={P.ok}
            front={<><span style={{ fontFamily: C.mono, color: P.bad, fontWeight: 700, marginRight: '0.5vw' }}>✕</span>{wrong}</>}
            back={<><span style={{ fontFamily: C.mono, color: P.ok, fontWeight: 700, marginRight: '0.5vw' }}>✓</span>{right}</>}
          />
        ))}
      </div>
      <Hint>clic en una tarjeta para ver lo correcto</Hint>
    </ThemedSlide>
  );
}
