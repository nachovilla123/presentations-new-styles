import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, FlipCard, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Qué vista o nivel uso?',
  seccion: 'Documentar una arquitectura',
  transition: 'zoom',
  notes: 'Repaso del bloque: para cada necesidad, qué vista del 4+1 o qué nivel del C4 conviene. Hacer clic en cada tarjeta para ver la respuesta. No está en la filmina original; resume las slides anteriores.',
};

const CARDS = [
  { q: 'Mostrar en qué servidores corre cada componente.', a: '4+1 · Vista Física', d: 'Diagrama de Despliegue', color: PALETTE.purple },
  { q: 'Las clases y objetos del «core» del dominio.', a: '4+1 · Vista Lógica', d: 'Clases, Paquetes', color: PALETTE.blue },
  { q: 'Explicarle al negocio con qué sistemas externos hablamos.', a: 'C4 · Nivel 1 Contexto', d: 'Sistema como caja negra', color: C.accent },
  { q: '¿Qué apps y bases de datos forman el sistema?', a: 'C4 · Nivel 2 Contenedores', d: 'Ejecutan código o guardan datos', color: PALETTE.blue },
  { q: 'El flujo paso a paso para cobrar una venta.', a: '4+1 · Vista de Procesos', d: 'Diagrama de Actividad', color: PALETTE.green },
  { q: 'Qué módulos y bibliotecas dependen de cuáles.', a: '4+1 · Vista de Despliegue', d: 'Componentes, Paquetes', color: PALETTE.red },
  { q: 'Cómo se reparten las responsabilidades dentro de la API.', a: 'C4 · Nivel 3 Componentes', d: 'Controllers, beans, fachadas', color: '#9bd7ff' },
  { q: 'Relacionar todo con lo que hace el usuario.', a: '4+1 · +1 Escenarios', d: 'Casos de uso', color: PALETTE.orange },
] as const;

export default function DocQueUso() {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index); else next.add(index);
      return next;
    });

  return (
    <ThemedSlide theme={THEME} kicker={`Repaso · ${open.size}/${CARDS.length}`} title="¿Qué vista o nivel uso?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1vw', marginTop: '2vw' }}>
        {CARDS.map((card, index) => (
          <FlipCard
            key={card.q}
            isOpen={open.has(index)}
            onToggle={() => toggle(index)}
            color={card.color}
            height="20vh"
            front={<span style={{ fontSize: '1.2vw' }}>{card.q}</span>}
            back={
              <span>
                <b style={{ display: 'block', color: card.color, fontSize: '1.3vw', marginBottom: '0.4vw' }}>{card.a}</b>
                <span style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>{card.d}</span>
              </span>
            }
          />
        ))}
      </div>
      <p style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, margin: '1.2vw 0 0' }}>clic en una tarjeta para ver la respuesta</p>
    </ThemedSlide>
  );
}
