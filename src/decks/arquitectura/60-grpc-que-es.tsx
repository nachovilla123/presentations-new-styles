import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Hi } from './parts/apis-colas';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'gRPC: qué es',
  seccion: 'Integración · APIs',
  steps: 3,
  transition: 'slide',
  notes: 'gRPC es un framework de llamada a procedimiento remoto (RPC) moderno, de código abierto y de alto rendimiento, que puede ejecutarse en cualquier entorno. Conecta servicios de manera eficiente en y entre centros de datos, con soporte para balanceo de carga, rastreo, verificación de estado y autenticación. También sirve para conectar dispositivos, aplicaciones móviles y navegadores a servicios de backend.',
};

const PLUGGABLE = ['balanceo de carga', 'rastreo', 'verificación de estado', 'autenticación'] as const;
const CLIENTS = [
  { icon: '📱', label: 'Apps móviles' },
  { icon: '🌐', label: 'Navegadores' },
  { icon: '🔌', label: 'Dispositivos' },
] as const;

export default function GrpcQueEs() {
  return (
    <ThemedSlide theme={THEME} kicker="Integración · APIs" title="gRPC" align="start">
      <Step at={1} effect="rise" isDimmedWhenPast>
        <p style={{ fontSize: '1.9vw', lineHeight: 1.4, margin: '2vw 0 0', maxWidth: '62vw' }}>
          Framework de <Hi>llamada a procedimiento remoto (RPC)</Hi> moderno, de código abierto y de <Hi>alto rendimiento</Hi>, que corre en cualquier entorno.
        </p>
      </Step>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5vw', marginTop: '2.5vw' }}>
        <Step at={2} effect="left" isDimmedWhenPast>
          <div className="card" style={{ height: '100%' }}>
            <span className="c-tag">Entre servicios</span>
            <span className="c-body" style={{ fontSize: '1.3vw' }}>Conecta servicios en y entre centros de datos, con soporte para:</span>
            <div className="chips" style={{ marginTop: '0.8vw' }}>
              {PLUGGABLE.map((item) => <span key={item} className="chip">{item}</span>)}
            </div>
          </div>
        </Step>
        <Step at={3} effect="right">
          <div className="card" style={{ height: '100%' }}>
            <span className="c-tag">Hacia el backend</span>
            <span className="c-body" style={{ fontSize: '1.3vw' }}>También conecta clientes con servicios de backend:</span>
            <div style={{ display: 'flex', gap: '1.4vw', marginTop: '1vw' }}>
              {CLIENTS.map((client, index) => (
                <div key={client.label} style={{ textAlign: 'center', fontSize: '1.1vw', color: [PALETTE.blue, PALETTE.green, PALETTE.purple][index] }}>
                  <div style={{ fontSize: '2.6vw' }}>{client.icon}</div>
                  {client.label}
                </div>
              ))}
              <div style={{ alignSelf: 'center', fontFamily: C.mono, fontSize: '1.2vw', color: C.dim }}>→ backend</div>
            </div>
          </div>
        </Step>
      </div>
    </ThemedSlide>
  );
}
