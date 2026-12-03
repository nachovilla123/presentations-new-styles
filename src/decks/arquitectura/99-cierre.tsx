import { MaskWords, Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Catedra, C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Gracias',
  seccion: 'Cierre',
  steps: 4,
  transition: 'curtain',
  notes: 'Cierre de la clase con cuatro ideas para llevarse, una por bloque: documentar, organizar por dentro, integrar, y elegir el mecanismo según la necesidad.',
};

const TAKEAWAYS = [
  { k: 'DOCUMENTAR', text: 'Una arquitectura se mira desde varias vistas (4+1) y niveles de zoom (C4).', color: PALETTE.blue },
  { k: 'ORGANIZAR', text: 'Clean y Hexagonal: el negocio en el centro, los detalles afuera y detrás de contratos.', color: PALETTE.purple },
  { k: 'INTEGRAR', text: 'APIs, colas, BD compartida o Kafka: cada mecanismo cambia el acoplamiento.', color: PALETTE.green },
  { k: 'ELEGIR', text: 'Sincrónico o asincrónico lo deciden el negocio y las restricciones técnicas.', color: C.accent },
] as const;

export default function Cierre() {
  return (
    <ThemedSlide theme={THEME} kicker="Diseño de Sistemas · Clase de cierre" title={<MaskWords text="¡Gracias!" delay={0.2} />} align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2vw', marginTop: '2vw' }}>
        {TAKEAWAYS.map((item, index) => (
          <Step key={item.k} at={index + 1} effect="pop">
            <div style={{ height: '100%', boxSizing: 'border-box', padding: '1.1vw 1.3vw', borderRadius: 12, borderLeft: `5px solid ${item.color}`, background: C.panel }}>
              <div style={{ fontFamily: C.mono, fontWeight: 700, fontSize: '1vw', letterSpacing: '0.06em', color: item.color }}>{item.k}</div>
              <div style={{ fontSize: '1.45vw', lineHeight: 1.4, marginTop: '0.3vw' }}>{item.text}</div>
            </div>
          </Step>
        ))}
      </div>
      <Catedra />
    </ThemedSlide>
  );
}
