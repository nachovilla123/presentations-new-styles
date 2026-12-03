import { useState } from 'react';
import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Caption, Hi } from './parts/apis-colas';
import { C, FlipCard, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Sistemas de mensajería: desafíos',
  seccion: 'Integración · Mensajería',
  steps: 3,
  transition: 'slide',
  notes: 'Desafíos de un sistema de mensajería: disponibilidad, velocidad de procesamiento y confirmación de procesamiento. La respuesta es desacoplar mediante mensajería, y elegir el modo de transmisión: cola (cada mensaje lo procesa un consumidor) o topic (cada mensaje llega a todos los suscriptores). Las tarjetas se dan vuelta con un clic para discutir cada desafío.',
};

const CHALLENGES = [
  { title: 'Disponibilidad', back: '¿Y si el consumidor está caído? La cola guarda los mensajes hasta que vuelva.', color: PALETTE.blue },
  { title: 'Velocidad de procesamiento', back: 'El productor puede ir más rápido: la cola amortigua picos y se escala sumando consumidores.', color: PALETTE.orange },
  { title: 'Confirmación de procesamiento', back: 'El consumidor confirma (ack) al terminar; si no confirma, el mensaje se vuelve a entregar.', color: PALETTE.green },
] as const;

export default function ColasDesafios() {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const toggle = (index: number) => setOpen((current) => {
    const next = new Set(current);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });
  return (
    <ThemedSlide theme={THEME} kicker="Sistemas de mensajería" title="Desafíos" align="start">
      <Step at={1} effect="rise">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2vw', marginTop: '1.6vw' }}>
          {CHALLENGES.map((challenge, index) => (
            <FlipCard
              key={challenge.title}
              isOpen={open.has(index)}
              onToggle={() => toggle(index)}
              color={challenge.color}
              height="17vh"
              front={<div style={{ fontSize: '1.6vw', fontWeight: 800, color: challenge.color }}>{challenge.title}<div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: C.dim, fontWeight: 400, marginTop: '0.6vw' }}>clic para ver →</div></div>}
              back={<div style={{ fontSize: '1.25vw' }}>{challenge.back}</div>}
            />
          ))}
        </div>
      </Step>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2vw', marginTop: '1.6vw' }}>
        <Step at={2} effect="left">
          <div className="card" style={{ height: '100%' }}>
            <span className="c-tag">La respuesta</span>
            <span className="c-title">Desacoplar mediante mensajería</span>
            <span className="c-body">Quien produce y quien procesa <Hi>no se conocen ni se esperan</Hi>.</span>
          </div>
        </Step>
        <Step at={3} effect="right">
          <div className="card" style={{ height: '100%' }}>
            <span className="c-tag">Modo de transmisión</span>
            <span className="c-title">Cola o Topic</span>
            <span className="c-body"><Hi>Cola</Hi>: un consumidor por mensaje. <Hi>Topic</Hi>: todos los suscriptores lo reciben.</span>
          </div>
        </Step>
      </div>
      <Caption>las tarjetas de arriba se dan vuelta con un clic</Caption>
    </ThemedSlide>
  );
}
