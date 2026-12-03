import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Tipos de API',
  seccion: 'Integración',
  steps: 2,
  transition: 'slide',
  notes: 'Tres formas de clasificar APIs. Por arquitectura: Local (servicios de sistema operativo, bibliotecas o middleware), Web (servicios entre componentes distribuidos, en general sobre HTTP) y Programa (ejecución de código de forma remota entre componentes distribuidos, RPC). Por alcance: Public (pública), Partner (para terceros) y Private (interna). Web: REST, SOAP, gRPC y GraphQL. Cada paso cambia de pestaña; también se puede hacer clic en las pestañas.',
};

const TABS = ['Por arquitectura', 'Por alcance', 'Web'] as const;

const ARCHITECTURE = [
  { name: 'Local', body: 'Servicios de sistema operativo, bibliotecas o middleware.', icon: '💻', color: PALETTE.orange },
  { name: 'Web', body: 'Servicios entre componentes distribuidos, en general sobre HTTP.', icon: '🌐', color: PALETTE.blue },
  { name: 'Programa', body: 'Ejecución de código remota entre componentes distribuidos (RPC).', icon: '⚙️', color: PALETTE.purple },
] as const;

const SCOPE = [
  { name: 'Public', es: 'Pública', who: 'cualquiera', color: PALETTE.green, size: 33 },
  { name: 'Partner', es: 'Para terceros', who: 'socios con acuerdo', color: PALETTE.blue, size: 23 },
  { name: 'Private', es: 'Interna', who: 'la propia organización', color: PALETTE.pink, size: 13 },
] as const;

const WEB = [
  { name: 'REST', body: 'Recursos y verbos HTTP', color: PALETTE.blue },
  { name: 'SOAP', body: 'Mensajes XML + contrato WSDL', color: PALETTE.teal },
  { name: 'gRPC', body: 'Llamadas remotas (RPC)', color: PALETTE.purple },
  { name: 'GraphQL', body: 'El cliente pide lo que necesita', color: PALETTE.pink },
] as const;

function Architecture() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.4vw' }}>
      {ARCHITECTURE.map((item, index) => (
        <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.12 }}
          style={{ padding: '1.2vw', borderRadius: 14, border: `2px solid ${item.color}`, background: C.panel, minHeight: '26vh', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '2.6vw' }}>{item.icon}</div>
          <div style={{ fontSize: '1.8vw', fontWeight: 800, color: item.color, marginTop: '0.4vw' }}>{item.name}</div>
          <div style={{ fontSize: '1.25vw', lineHeight: 1.4, marginTop: '0.5vw' }}>{item.body}</div>
        </motion.div>
      ))}
    </div>
  );
}

function Scope() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '2vw' }}>
      <div style={{ position: 'relative', height: '34vh' }}>
        {SCOPE.map((item, index) => (
          <motion.div key={item.name} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: (2 - index) * 0.15, type: 'spring', stiffness: 200, damping: 18 }}
            style={{ position: 'absolute', left: '50%', top: '50%', width: `${item.size}vh`, height: `${item.size}vh`, marginLeft: `-${item.size / 2}vh`, marginTop: `-${item.size / 2}vh`, borderRadius: '50%', border: `2px solid ${item.color}`, background: `${item.color}14`, display: 'flex', justifyContent: 'center', paddingTop: '0.6vw', boxSizing: 'border-box', fontFamily: C.mono, fontSize: '0.95vw', fontWeight: 700, color: item.color }}>
            {item.name}
          </motion.div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9vw' }}>
        {SCOPE.map((item, index) => (
          <motion.div key={item.name} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * 0.12 }}
            style={{ padding: '0.7vw 1vw', borderLeft: `4px solid ${item.color}`, background: C.panel, borderRadius: '0 8px 8px 0' }}>
            <span style={{ fontSize: '1.6vw', fontWeight: 800, color: item.color }}>{item.name}</span>
            <span style={{ fontSize: '1.3vw', marginLeft: '0.8vw' }}>({item.es})</span>
            <div style={{ fontSize: '1.05vw', color: C.dim }}>la usa: {item.who}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Web() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.2vw' }}>
      {WEB.map((item, index) => (
        <motion.div key={item.name} initial={{ opacity: 0, rotateX: -80 }} animate={{ opacity: 1, rotateX: 0 }} transition={{ delay: index * 0.1, type: 'spring', stiffness: 200, damping: 18 }}
          style={{ padding: '1.2vw', borderRadius: 14, border: `2px solid ${item.color}`, background: C.panel, minHeight: '22vh', boxSizing: 'border-box' }}>
          <div style={{ fontSize: '2.2vw', fontWeight: 800, color: item.color }}>{item.name}</div>
          <div style={{ fontSize: '1.2vw', lineHeight: 1.4, marginTop: '0.6vw' }}>{item.body}</div>
        </motion.div>
      ))}
    </div>
  );
}

export default function IntegracionTiposApi() {
  const step = useStep();
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  const active = picked ?? Math.min(step, TABS.length - 1);
  return (
    <ThemedSlide theme={THEME} kicker="Integración · APIs" title="Tipos de API" align="start">
      <div style={{ display: 'flex', gap: '0.8vw', marginTop: '1.2vw' }}>
        {TABS.map((tab, index) => (
          <button
            key={tab}
            type="button"
            onClick={(event) => { setPicked(index); event.currentTarget.blur(); }}
            style={{ cursor: 'pointer', padding: '0.5vw 1.4vw', borderRadius: 999, border: `2px solid ${index === active ? C.accent : C.line}`, background: index === active ? C.accent : 'transparent', color: index === active ? '#0f1626' : '#fff', font: 'inherit', fontSize: '1.2vw', fontWeight: 700, transition: 'all 0.25s' }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div style={{ marginTop: '1.8vw' }}>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {active === 0 && <Architecture />}
            {active === 1 && <Scope />}
            {active === 2 && <Web />}
          </motion.div>
        </AnimatePresence>
      </div>
    </ThemedSlide>
  );
}
