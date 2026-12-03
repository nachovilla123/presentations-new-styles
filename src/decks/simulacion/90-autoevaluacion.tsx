import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, P, THEME } from './parts/ui';

export const meta: SlideMeta = { title: 'Autoevaluación', seccion: 'Práctica', transition: 'zoom' };

const QUESTIONS = [
  { q: 'Clasificá IA, TA, N, NS, PPS y PTO.', a: 'Datos: IA, TA. Control: N. Estado: NS. Resultado: PPS y PTO.' },
  { q: '¿Por qué la salida no tiene EFNC en la cola simple?', a: 'Una salida no determina otra (depende del TA) y la próxima llegada ya la anotó la llegada anterior.' },
  { q: 'T = 18, NS = 2, TPLL = 24, TPS = 18, próximo TA = 2. Resolvé la fila.', a: 'TPLL 24 > TPS 18 → salida. T = 18, NS = 1. NS ≥ 1 → TPS = 18 + 2 = 20. TPLL sigue en 24.' },
  { q: '¿Qué significa TPS = HV y cuándo se asigna?', a: '«Nunca»: no hay salida agendada. Se asigna cuando sale alguien y NS queda en 0 (y al inicio).' },
  { q: '¿Por qué hace falta el vaciamiento?', a: 'Porque PPS = (STS − STLL)/NT solo es correcto si todos los que entraron también salieron.' },
  { q: '¿Cómo reconocés un ejercicio de tiempo comprometido?', a: 'El TA se conoce desde la llegada. Un solo evento (llegada) y TC = max(T, TC) + TA. No hay vaciamiento.' },
  { q: 'Pasos de la función inversa para f(x) = 2x en [0,1].', a: 'F(x) = x²; igualo F(x) = U; despejo x = √U.' },
  { q: '¿De qué depende la eficiencia del rechazo y cómo se mejora?', a: '1/((b−a)·M). Se mejora bajando M al máximo de f o usando una función envolvente; [a, b] no se cambia.' },
  { q: 'En el modelo de stock con Δt, clasificá venta, emisión y llegada de pedido.', a: 'Venta: propio del Δt. Emisión: comprometido para Δt futuro (escribe la TEF). Llegada: comprometido en Δt anterior.' },
  { q: 'IA en minutos y costos diarios: ¿qué metodología y qué Δt?', a: 'Δt constante con Δt = 1 día: no se puede iterar por menos que la unidad de los valores fijos.' },
] as const;

export default function Autoevaluacion() {
  const [revealed, setRevealed] = useState<ReadonlySet<number>>(new Set());
  const toggle = (index: number) =>
    setRevealed((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index); else next.add(index);
      return next;
    });

  return (
    <ThemedSlide theme={THEME} kicker={`Práctica · ${revealed.size}/${QUESTIONS.length} respondidas`} title="Contestá antes de mirar" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9vw', marginTop: '1.2vw' }}>
        {QUESTIONS.map((item, index) => {
          const isOpen = revealed.has(index);
          return (
            <button
              key={item.q}
              type="button"
              onClick={(event) => { toggle(index); event.currentTarget.blur(); }}
              style={{ textAlign: 'left', cursor: 'pointer', height: '8.4vh', minHeight: '5.2vw', padding: '0.5vw 0.9vw', borderRadius: 10, border: `2px solid ${isOpen ? P.ok : C.line}`, background: isOpen ? 'rgb(122 255 201 / 0.1)' : C.panel, color: '#fff', font: 'inherit', overflow: 'hidden', transition: 'border-color 0.3s, background 0.3s' }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={isOpen ? 'a' : 'q'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} style={{ fontSize: '0.98vw', lineHeight: 1.3 }}>
                  <span style={{ fontFamily: C.mono, fontWeight: 700, color: isOpen ? P.ok : C.accent, marginRight: '0.5vw' }}>{String(index + 1).padStart(2, '0')}{isOpen ? ' ✓' : ''}</span>
                  {isOpen ? item.a : item.q}
                </motion.div>
              </AnimatePresence>
            </button>
          );
        })}
      </div>
      <p style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, margin: '0.9vw 0 0' }}>clic en una tarjeta para ver la respuesta · otra vez para volver a la pregunta</p>
    </ThemedSlide>
  );
}
