import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { StepBullets } from './parts/integracion';
import { Box, C, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'SOAP',
  seccion: 'Integración',
  steps: 4,
  transition: 'slide',
  notes: 'Los servicios SOAP (Web Services) basan su comunicación en el protocolo SOAP (Simple Object Access Protocol). SOAP es un protocolo estándar que define cómo dos componentes pueden comunicarse por medio de intercambio de datos XML. Funcionan por lo general a través de HTTP, que es lo más común al invocar un Web Service, pero SOAP no está limitado a este protocolo: puede enviarse por FTP, POP3, SMTP, TCP o colas de mensajería. Utiliza WSDL (Web Services Description Language) para generar la interfaz del servicio, su punto de entrada; se lo conoce como archivo WSDL o contrato, accesible en la red por una URL que termina en ?wsdl.',
};

const ITEMS = [
  { k: 'SOAP', text: <><b>S</b>imple <b>O</b>bject <b>A</b>ccess <b>P</b>rotocol: la base de los Web Services SOAP.</> },
  { k: 'XML', text: 'Protocolo estándar: dos componentes se comunican intercambiando XML.' },
  { k: 'TRANSPORTE', text: 'Por lo general HTTP, pero no está limitado: FTP, POP3, SMTP, TCP, colas.', color: PALETTE.blue },
  { k: 'WSDL', text: <>El <b>contrato</b>: interfaz y punto de entrada, publicado en una URL <code>?wsdl</code>.</>, color: PALETTE.green },
];

const TRANSPORTS = ['HTTP', 'FTP', 'POP3', 'SMTP', 'TCP', 'Cola'] as const;

export default function SoapQueEs() {
  const step = useStep();
  const tick = useTick(1000, step);
  const transport = step >= 3 ? TRANSPORTS[Math.floor(tick / 2) % TRANSPORTS.length] : 'HTTP';
  const isBack = tick % 2 === 1;
  return (
    <ThemedSlide theme={THEME} kicker="Integración · APIs web" title="SOAP" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5vw', marginTop: '1.4vw' }}>
        <StepBullets items={ITEMS} fontSize="1.3vw" gap="0.7vw" />
        <Stage height="44vh" style={{ marginTop: 0 }}>
          <Box label="Cliente" sub="cualquier stack" x="0" y="6vh" w="12vw" color={PALETTE.purple} />
          <Box label="Servicio SOAP" sub="Productos" x="28vw" y="6vh" w="13vw" color={PALETTE.teal} />
          <div style={{ position: 'absolute', left: '12vw', right: '13vw', top: '10.5vh', borderTop: `2px dashed ${C.line}` }} />
          <motion.div key={transport} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            style={{ position: 'absolute', left: '14vw', width: '12vw', top: '13vh', textAlign: 'center', fontFamily: C.mono, fontSize: '1.05vw', fontWeight: 700, color: transport === 'HTTP' ? C.accent : PALETTE.blue }}>
            vía {transport}
          </motion.div>
          {step >= 2 && !isBack && <Packet key={`r${tick}`} from={['12vw', '10.5vh']} to={['28vw', '10.5vh']} label="XML" duration={0.85} />}
          {step >= 2 && isBack && <Packet key={`s${tick}`} from={['28vw', '10.5vh']} to={['12vw', '10.5vh']} label="XML" color={C.ok} duration={0.85} />}
          <motion.div initial={false} animate={{ opacity: step >= 4 ? 1 : 0, y: step >= 4 ? 0 : 12 }}
            style={{ position: 'absolute', left: '14vw', top: '24vh', width: '27vw', padding: '0.8vw', borderRadius: 10, border: `2px solid ${PALETTE.green}`, background: C.panel }}>
            <div style={{ fontFamily: C.mono, fontSize: '0.85vw', color: PALETTE.green, fontWeight: 700 }}>📄 CONTRATO</div>
            <div style={{ fontFamily: C.mono, fontSize: '0.95vw', marginTop: '0.3vw', wordBreak: 'break-all' }}>
              https://services.blogsoa.com/Productos<span style={{ color: C.accent, fontWeight: 700 }}>?wsdl</span>
            </div>
          </motion.div>
        </Stage>
      </div>
    </ThemedSlide>
  );
}
