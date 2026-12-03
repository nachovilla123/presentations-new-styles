import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { StepBullets } from './parts/integracion';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Por qué integrar sistemas?',
  seccion: 'Integración',
  steps: 5,
  transition: 'slide',
  notes: 'Necesidades de integración: los sistemas generalmente no son aislados y necesitan de otros para subsistir; existen lógicas ya creadas que resuelven ciertas tareas; los sistemas deben compartir datos y no desean "copiarlos" sino "consultarlos"; necesidades vinculadas al negocio (ej.: un e-commerce que necesita procesar pagos a través de la plataforma) y al marco legal (ej.: un sistema que necesita emitir facturas electrónicas conforme a la reglamentación argentina vigente).',
};

const NEEDS = [
  { k: '01', text: 'Los sistemas no son aislados: necesitan de otros para subsistir.' },
  { k: '02', text: 'Ya existen lógicas creadas que resuelven ciertas tareas.' },
  { k: '03', text: <>Compartir datos sin <i>copiarlos</i>: <b>consultarlos</b>.</> },
  { k: '04', text: 'Necesidades vinculadas al negocio.', color: PALETTE.blue },
  { k: '05', text: 'Necesidades vinculadas al marco legal.', color: PALETTE.pink },
] as const;

const EXAMPLES = [
  { at: 4, color: PALETTE.blue, tag: 'Negocio', title: 'E-commerce', body: 'Necesita procesar pagos a través de la plataforma.', icon: '🛒 → 💳' },
  { at: 5, color: PALETTE.pink, tag: 'Marco legal', title: 'Factura electrónica', body: 'Emitir facturas conforme a la reglamentación vigente en Argentina.', icon: '🧾 → 🏛️' },
] as const;

export default function IntegracionPorQue() {
  return (
    <ThemedSlide theme={THEME} kicker="Necesidades de integración" title="¿Por qué integrar sistemas?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '2.5vw', marginTop: '1.4vw' }}>
        <StepBullets items={NEEDS} fontSize="1.35vw" gap="0.7vw" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2vw' }}>
          {EXAMPLES.map((example) => (
            <Step key={example.tag} at={example.at} effect="right">
              <div style={{ padding: '1vw 1.2vw', borderRadius: 12, border: `2px solid ${example.color}`, background: C.panel }}>
                <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: example.color, fontWeight: 700, letterSpacing: '0.06em' }}>EJEMPLO · {example.tag.toUpperCase()}</div>
                <div style={{ fontSize: '1.6vw', fontWeight: 800, marginTop: '0.3vw' }}>{example.title} <span style={{ fontSize: '1.3vw' }}>{example.icon}</span></div>
                <div style={{ fontSize: '1.2vw', lineHeight: 1.4, marginTop: '0.3vw', color: '#fff' }}>{example.body}</div>
              </div>
            </Step>
          ))}
        </div>
      </div>
    </ThemedSlide>
  );
}
