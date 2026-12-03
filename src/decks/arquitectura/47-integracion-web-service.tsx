import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { StepBullets } from './parts/integracion';
import { Box, C, Mono, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: '¿Qué es un Web Service?',
  seccion: 'Integración',
  steps: 4,
  transition: 'slide',
  notes: 'Un servicio web es un término genérico para un componente de software interoperable de máquina a máquina que está alojado en una ubicación direccionable de red. Posee una interfaz; oculta los detalles de implementación para que se pueda utilizar independientemente de la plataforma y del stack tecnológico; se buscan implementaciones de tecnología cruzada, orientadas a componentes y poco acopladas; pueden utilizarse solos o con otros servicios web para realizar una agregación compleja o una transacción comercial.',
};

const ITEMS = [
  { k: 'INTERFAZ', text: 'Posee una interfaz.' },
  { k: 'OCULTA', text: 'Oculta la implementación: se usa sin importar plataforma ni stack.' },
  { k: 'CRUZADA', text: 'Tecnología cruzada, orientada a componentes y poco acoplada.', color: PALETTE.blue },
  { k: 'AGREGA', text: 'Solo o con otros servicios: agregación compleja o transacción comercial.', color: PALETTE.green },
] as const;

const CLIENTS = [
  { label: 'App Java', y: 1, at: 0 },
  { label: 'App .NET', y: 13, at: 3 },
  { label: 'Mobile', y: 25, at: 3 },
] as const;

export default function IntegracionWebService() {
  const step = useStep();
  const tick = useTick(1000, step);
  const visibleClients = CLIENTS.filter((client) => step >= client.at);
  const sender = visibleClients[tick % visibleClients.length];
  return (
    <ThemedSlide theme={THEME} kicker="Integración · Servicios" title="¿Qué es un Web Service?" align="start">
      <p style={{ fontSize: '1.35vw', lineHeight: 1.45, margin: '0.8vw 0 0', maxWidth: '70vw', color: '#fff' }}>
        Un <b>componente de software interoperable</b> de <b>máquina a máquina</b>, alojado en una <b>ubicación direccionable de red</b>.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '2vw', marginTop: '1vw' }}>
        <StepBullets items={ITEMS} fontSize="1.25vw" gap="0.6vw" />
        <Stage height="38vh" style={{ marginTop: 0 }}>
          {CLIENTS.map((client) => (
            <motion.div key={client.label} initial={false} animate={{ opacity: step >= client.at ? 1 : 0 }}>
              <Box label={client.label} x="0" y={`${client.y}vh`} w="9vw" color={PALETTE.purple} />
            </motion.div>
          ))}
          {/* the service: interface on the left edge, implementation inside */}
          <div style={{ position: 'absolute', left: '17vw', top: '4vh', width: '15vw', height: '22vh', borderRadius: 12, border: `2px solid ${C.accent}`, background: C.panel, padding: '0.7vw', boxSizing: 'border-box' }}>
            <div style={{ fontWeight: 800, fontSize: '1.2vw', color: C.accent }}>Web Service</div>
            <div style={{ fontFamily: C.mono, fontSize: '0.75vw', color: C.dim }}>https://ws.ejemplo.com</div>
            <motion.div initial={false} animate={{ filter: step >= 2 ? 'blur(5px)' : 'blur(0px)', opacity: step >= 2 ? 0.5 : 1 }}
              style={{ marginTop: '0.8vw', fontFamily: C.mono, fontSize: '0.85vw', lineHeight: 1.5, color: '#fff' }}>
              class PagoService…<br />SQL Server<br />Linux · JVM
            </motion.div>
            {step >= 2 && <div style={{ position: 'absolute', left: 0, right: 0, top: '11vh', textAlign: 'center', fontSize: '2vw' }}>🔒</div>}
          </div>
          <motion.div initial={false} animate={{ opacity: step >= 1 ? 1 : 0, scaleY: step >= 1 ? 1 : 0 }}
            style={{ position: 'absolute', left: '16vw', top: '4vh', width: '1.2vw', height: '22vh', borderRadius: 6, background: C.accent, display: 'grid', placeItems: 'center' }}>
            <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontFamily: C.mono, fontSize: '0.75vw', fontWeight: 700, color: '#0f1626' }}>INTERFAZ</span>
          </motion.div>
          {sender && <Packet key={`p${tick}`} from={['9vw', `${sender.y + 3}vh`]} to={['16vw', '15vh']} duration={0.7} />}
          {/* aggregation with other services */}
          {['Servicio de stock', 'Servicio de pagos'].map((label, index) => (
            <motion.div key={label} initial={false} animate={{ opacity: step >= 4 ? 1 : 0, x: step >= 4 ? 0 : 20 }}>
              <Box label={label} x="35vw" y={`${2 + index * 14}vh`} w="10vw" color={PALETTE.green} style={{ fontSize: '0.9vw' }} />
            </motion.div>
          ))}
          {step >= 4 && <Packet key={`s${tick}`} from={['32vw', '15vh']} to={['35vw', `${5 + (tick % 2) * 14}vh`]} color={PALETTE.green} duration={0.6} delay={0.3} />}
          <div style={{ position: 'absolute', left: 0, bottom: 0, fontSize: '0.95vw', color: C.dim }}>
            {step >= 3 ? <>Cualquier cliente, cualquier stack: solo conoce la <Mono>interfaz</Mono>.</> : ' '}
          </div>
        </Stage>
      </div>
    </ThemedSlide>
  );
}
