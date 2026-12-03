import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Code, Packet, PALETTE, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'SOAP: solicitud y respuesta',
  seccion: 'Integración',
  steps: 2,
  transition: 'slide',
  notes: 'Ejemplo de la operación aplicarVenta. La solicitud lleva en el Body un aplicarVentaRequest con código de producto, cantidad, almacén y precio total. La respuesta lleva un aplicarVentaResponse con código, descripción ("La venta se ha registrado exitosamente") y número de orden. Ambos mensajes respetan la estructura Envelope / Header / Body.',
};

const REQUEST = `<soapenv:Envelope xmlns:soapenv="…/soap/envelope/">
  <soap:Header/>
  <soapenv:Body>
    <aplicarVentaRequest xmlns="…/Productos">
      <codigoProducto>1KL979GY</codigoProducto>
      <cantidadProducto>2</cantidadProducto>
      <almacen>Centro</almacen>
      <precioTotal>7600.72</precioTotal>
    </aplicarVentaRequest>
  </soapenv:Body>
</soapenv:Envelope>`;

const RESPONSE = `<soapenv:Envelope xmlns:soapenv="…/soap/envelope/">
  <soap:Header/>
  <soapenv:Body>
    <aplicarVentaResponse xmlns="…/Productos">
      <codigo>0</codigo>
      <descripcion>La venta se ha registrado exitosamente</descripcion>
      <numeroOrden>356-MNC298</numeroOrden>
    </aplicarVentaResponse>
  </soapenv:Body>
</soapenv:Envelope>`;

export default function SoapSolicitudRespuesta() {
  const step = useStep();
  const tick = useTick(1400, step);
  return (
    <ThemedSlide theme={THEME} kicker="SOAP · Estructura" title="Solicitud y respuesta" align="start">
      <Stage height="10vh" style={{ marginTop: '1vw' }}>
        <Box label="Cliente" sub="tienda" x="0" y="0" w="12vw" color={PALETTE.purple} />
        <Box label="Servicio SOAP" sub="Productos" x="74vw" y="0" w="14vw" color={PALETTE.teal} />
        <div style={{ position: 'absolute', left: '12vw', width: '62vw', top: '4.5vh', borderTop: `2px dashed ${C.line}` }} />
        <div style={{ position: 'absolute', left: '12vw', width: '62vw', top: '5.5vh', textAlign: 'center', fontFamily: C.mono, fontSize: '1vw', color: C.dim }}>
          {step === 0 ? 'operación: aplicarVenta' : step === 1 ? '→ aplicarVentaRequest' : '← aplicarVentaResponse'}
        </div>
        {step === 1 && <Packet key={`r${tick}`} from={['12vw', '4.5vh']} to={['74vw', '4.5vh']} label="✉" duration={1.2} />}
        {step === 2 && <Packet key={`s${tick}`} from={['74vw', '4.5vh']} to={['12vw', '4.5vh']} label="✉" color={C.ok} duration={1.2} />}
      </Stage>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4vw', marginTop: '1.4vw' }}>
        {[{ at: 1, label: 'Solicitud', color: C.accent, code: REQUEST }, { at: 2, label: 'Respuesta', color: C.ok, code: RESPONSE }].map((part) => (
          <motion.div key={part.label} initial={false} animate={{ opacity: step >= part.at ? (step === part.at ? 1 : 0.45) : 0, y: step >= part.at ? 0 : 20 }} transition={{ duration: 0.5 }}>
            <div style={{ fontWeight: 800, fontSize: '1.4vw', color: part.color, marginBottom: '0.5vw' }}>{part.label}</div>
            <Code path={part.label === 'Solicitud' ? 'request.xml' : 'response.xml'} fontSize="0.88vw">{part.code}</Code>
          </motion.div>
        ))}
      </div>
    </ThemedSlide>
  );
}
