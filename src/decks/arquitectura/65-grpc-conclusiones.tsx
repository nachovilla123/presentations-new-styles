import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'gRPC: conclusiones',
  seccion: 'Integración · APIs',
  steps: 4,
  transition: 'slide',
  notes: 'gRPC está centrado en la comunicación entre servicios/microservicios, tiene soporte multilenguaje (el .proto genera código para cada lenguaje), su flujo de intercambio es más pequeño (binario protobuf) y soporta streaming bidireccional sobre HTTP/2.',
};

const ITEMS = [
  { icon: '⇄', title: 'Entre servicios', body: 'Centrado en la comunicación entre servicios y microservicios.', color: PALETTE.blue },
  { icon: '{ }', title: 'Multilenguaje', body: 'Un mismo .proto genera código para cada lenguaje.', color: PALETTE.purple },
  { icon: '▣', title: 'Flujo más pequeño', body: 'Binario serializado: menos bytes que JSON o XML.', color: PALETTE.teal },
  { icon: '⇅', title: 'Streaming bidireccional', body: 'Cliente y servidor envían flujos a la vez sobre HTTP/2.', color: PALETTE.pink },
] as const;

export default function GrpcConclusiones() {
  return (
    <ThemedSlide theme={THEME} kicker="gRPC" title="Conclusiones" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.6vw', marginTop: '2.4vw' }}>
        {ITEMS.map((item, index) => (
          <Step key={item.title} at={index + 1} effect="pop">
            <div style={{ display: 'flex', gap: '1.4vw', alignItems: 'center', padding: '1.4vw 1.6vw', borderRadius: 12, border: `2px solid ${item.color}`, background: C.panel, height: '100%', boxSizing: 'border-box' }}>
              <div style={{ fontFamily: C.mono, fontSize: '2.6vw', fontWeight: 700, color: item.color, minWidth: '5vw', textAlign: 'center' }}>{item.icon}</div>
              <div>
                <div style={{ fontSize: '1.7vw', fontWeight: 800, color: item.color }}>{item.title}</div>
                <div style={{ fontSize: '1.3vw', lineHeight: 1.35, marginTop: '0.3vw' }}>{item.body}</div>
              </div>
            </div>
          </Step>
        ))}
      </div>
    </ThemedSlide>
  );
}
