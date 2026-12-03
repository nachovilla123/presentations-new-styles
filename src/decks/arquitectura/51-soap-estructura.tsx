import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { GroupCode, type CodeLine } from './parts/integracion';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'SOAP: estructura',
  seccion: 'Integración',
  steps: 4,
  transition: 'slide',
  notes: 'Un mensaje SOAP es un documento XML: un Envelope (sobre) que contiene un Header opcional con bloques de cabecera (seguridad, transacciones, metadatos) y un Body obligatorio con los elementos del mensaje. Si algo sale mal, el Body lleva un elemento Fault con el error.',
};

const LINES: readonly CodeLine[] = [
  { text: '<?xml version="1.0"?>', group: 1 },
  { text: '<soap:Envelope', group: 1 },
  { text: '  xmlns:soap="http://www.w3.org/2001/12/soap-envelope">', group: 1 },
  { text: '  <soap:Header>', group: 2 },
  { text: '    ...', group: 2 },
  { text: '  </soap:Header>', group: 2 },
  { text: '  <soap:Body>', group: 3 },
  { text: '    ...', group: 3 },
  { text: '    <soap:Fault> ... </soap:Fault>', group: 4 },
  { text: '  </soap:Body>', group: 3 },
  { text: '</soap:Envelope>', group: 1 },
];

function Layer({ at, step, label, color, children, isOptional }: { at: number; step: number; label: string; color: string; children?: ReactNode; isOptional?: boolean }) {
  const isShown = step >= at;
  return (
    <motion.div
      initial={false}
      animate={{ opacity: isShown ? 1 : 0, scale: isShown ? 1 : 0.92 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{ border: `2px solid ${color}`, borderRadius: 12, padding: '0.6vw 0.9vw 0.8vw', background: step === at ? `${color}22` : C.panel, transition: 'background 0.4s' }}
    >
      <div style={{ fontWeight: 800, fontSize: '1.2vw', color, marginBottom: children ? '0.5vw' : 0 }}>
        {label}
        {isOptional && <span style={{ fontFamily: C.mono, fontSize: '0.8vw', color: C.dim, marginLeft: '0.6vw' }}>opcional</span>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45vw' }}>{children}</div>
    </motion.div>
  );
}

function Leaf({ label, color }: { label: string; color: string }) {
  return <div style={{ padding: '0.45vw', borderRadius: 8, border: `1px solid ${color}`, textAlign: 'center', fontSize: '1vw', color: '#fff' }}>{label}</div>;
}

const CAPTIONS = [
  'Un mensaje SOAP es un documento XML con partes fijas.',
  'Envelope: el sobre que envuelve todo el mensaje.',
  'Header: bloques de cabecera (seguridad, transacción…).',
  'Body: el contenido del mensaje (la operación y sus datos).',
  'Fault: dentro del Body, informa errores.',
] as const;

export default function SoapEstructura() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="SOAP" title="Estructura de un mensaje" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: '2.5vw', marginTop: '1.4vw', alignItems: 'start' }}>
        <Layer at={1} step={step} label="SOAP Envelope" color={C.accent}>
          <Layer at={2} step={step} label="SOAP Header" color={PALETTE.blue} isOptional>
            <Leaf label="Header Block" color={PALETTE.blue} />
            <Leaf label="Header Block" color={PALETTE.blue} />
          </Layer>
          <Layer at={3} step={step} label="SOAP Body" color={PALETTE.green}>
            <Leaf label="Element" color={PALETTE.green} />
            <Leaf label="Element" color={PALETTE.green} />
            <Layer at={4} step={step} label="SOAP Fault" color={C.bad} />
          </Layer>
        </Layer>
        <div>
          <GroupCode lines={LINES} active={step} shownUpTo={Math.max(step, 0)} path="mensaje.xml" fontSize="1.05vw" />
          <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            style={{ marginTop: '1vw', padding: '0.7vw 1.1vw', borderLeft: `4px solid ${C.accent}`, background: C.panel, borderRadius: '0 8px 8px 0', fontSize: '1.3vw', lineHeight: 1.4 }}>
            {CAPTIONS[step]}
          </motion.div>
        </div>
      </div>
    </ThemedSlide>
  );
}
