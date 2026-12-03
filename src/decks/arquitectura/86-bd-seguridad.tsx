import type { ReactNode } from 'react';
import { Step, useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { BD_APPS, DbCylinder } from './parts/bdkafka';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'BD compartida: seguridad (CIA)',
  seccion: 'Integración',
  steps: 3,
  transition: 'slide',
  notes: 'Se debe considerar la seguridad (CIA) de los datos. Confidencialidad: si todos se conectan a la misma base, hay que restringir qué tablas ve cada sistema (usuarios, esquemas, vistas). Integridad: cualquier sistema con permiso de escritura puede dejar datos inválidos que después leen todos. Disponibilidad: la base es un punto único de falla; si cae, caen todos los componentes que dependen de ella.',
};

function Card({ letter, title, color, children, at }: { letter: string; title: string; color: string; children: ReactNode; at: number }) {
  return (
    <Step at={at} effect="rise">
      <div style={{ height: '50vh', boxSizing: 'border-box', padding: '1.2vw', borderRadius: 14, border: `2px solid ${color}`, background: C.panel, display: 'flex', flexDirection: 'column', gap: '0.8vw' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.8vw' }}>
          <span style={{ fontWeight: 900, fontSize: '3.2vw', color }}>{letter}</span>
          <span style={{ fontWeight: 800, fontSize: '1.5vw' }}>{title}</span>
        </div>
        {children}
      </div>
    </Step>
  );
}

const TABLES = [
  { name: 'clientes', ok: true },
  { name: 'pedidos', ok: true },
  { name: 'tarjetas', ok: false },
  { name: 'sueldos', ok: false },
] as const;

export default function BdSeguridad() {
  const step = useStep();
  const text = { fontSize: '1.15vw', lineHeight: 1.45 } as const;
  return (
    <ThemedSlide theme={THEME} kicker="Problema 4" title="Seguridad (CIA)" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.4vw', marginTop: '1.6vw' }}>
        <Card at={1} letter="C" title="Confidencialidad" color={PALETTE.blue}>
          <span style={text}>¿Qué tablas ve cada sistema? Con un mismo acceso, Logística podría leer todo.</span>
          <div style={{ fontFamily: C.mono, fontSize: '1.05vw', display: 'grid', gap: '0.4vw' }}>
            {TABLES.map((table) => (
              <div key={table.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3vw 0.7vw', borderRadius: 6, background: table.ok ? 'rgb(122 255 201 / 0.1)' : 'rgb(255 107 107 / 0.15)' }}>
                <span>{table.name}</span>
                <span style={{ color: table.ok ? C.ok : C.bad }}>{table.ok ? 'la necesita' : '👁 no debería'}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card at={2} letter="I" title="Integridad" color={PALETTE.orange}>
          <span style={text}>Cualquiera con permiso de escritura puede dejar datos inválidos… que después leen todos.</span>
          <div style={{ fontFamily: C.mono, fontSize: '1vw', padding: '0.6vw', borderRadius: 8, background: 'rgb(8 12 24 / 0.6)', lineHeight: 1.7 }}>
            <div style={{ color: C.dim }}>-- bug en Ventas</div>
            <div>UPDATE pedidos SET total = <span style={{ color: C.bad }}>-999</span></div>
            <div style={{ color: C.bad }}>→ Facturación factura mal</div>
          </div>
        </Card>
        <Card at={3} letter="A" title="Disponibilidad" color={PALETTE.red}>
          <span style={text}>La base es un punto único de falla: si cae, caen todos.</span>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6vw' }}>
            <div style={{ display: 'flex', gap: '0.5vw' }}>
              {BD_APPS.map((app) => (
                <span key={app.name} style={{ padding: '0.2vw 0.6vw', borderRadius: 6, fontSize: '0.9vw', fontWeight: 700, border: `2px solid ${step >= 3 ? C.bad : app.color}`, color: step >= 3 ? C.bad : app.color, transition: 'all 0.6s 0.4s' }}>{app.name}{step >= 3 ? ' ✕' : ''}</span>
              ))}
            </div>
            <DbCylinder label="BD central" sub={step >= 3 ? 'caída' : 'OK'} width="8vw" isDead={step >= 3} />
          </div>
        </Card>
      </div>
    </ThemedSlide>
  );
}
