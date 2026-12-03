import { AnimatePresence, motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { GroupCode, type CodeLine } from './parts/integracion';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'SOAP: WSDL y XSD',
  seccion: 'Integración',
  steps: 4,
  transition: 'slide',
  notes: 'En el archivo WSDL se describe todo el servicio web, las operaciones disponibles y las estructuras de datos de los mensajes de cada operación (XSD). En el archivo XSD se describen las estructuras de datos de los mensajes de cada operación. El WSDL importa el XSD desde la sección types. Con el WSDL, las herramientas generan el cliente automáticamente.',
};

const WSDL: readonly CodeLine[] = [
  { text: '<wsdl:definitions name="Productos"', group: 1 },
  { text: '    targetNamespace="http://services.blogsoa.com/Productos">', group: 1 },
  { text: '  <wsdl:message name="consultarProductosRequest">', group: 2 },
  { text: '    <wsdl:part element="prod:consultarProductosRequest"/>', group: 2 },
  { text: '  </wsdl:message>', group: 2 },
  { text: '  <wsdl:message name="consultarProductosResponse"> …', group: 2 },
  { text: '  <wsdl:types>', group: 3 },
  { text: '    <schema>', group: 3 },
  { text: '      <import schemaLocation="../XSD/productos.xsd"/>', group: 3 },
  { text: '    </schema>', group: 3 },
  { text: '  </wsdl:types>', group: 3 },
  { text: '</wsdl:definitions>', group: 1 },
];

const XSD: readonly CodeLine[] = [
  { text: '<xsd:schema targetNamespace="http://elements.blogsoa.com/Productos">', group: 4 },
  { text: '  <xsd:element name="consultarProductosRequest"', group: 4 },
  { text: '      type="tipos:ConsultarProductosRequest"/>', group: 4 },
  { text: '  <xsd:complexType name="ConsultarProductosRequest">', group: 4 },
  { text: '    <xsd:sequence>', group: 4 },
  { text: '      <xsd:element name="codigoProducto" type="xsd:string"/>', group: 4 },
  { text: '      <xsd:element name="nombreProducto" type="xsd:string"/>', group: 4 },
  { text: '      <xsd:element name="categoria" type="xsd:string"/>', group: 4 },
  { text: '      <xsd:element name="almacen" type="xsd:string"/>', group: 4 },
  { text: '    </xsd:sequence>', group: 4 },
  { text: '  </xsd:complexType>', group: 4 },
  { text: '</xsd:schema>', group: 4 },
];

const PARTS = [
  { at: 1, file: 'Productos?wsdl', label: 'Todo el servicio web', color: C.accent },
  { at: 2, file: 'wsdl:message', label: 'Operaciones y sus mensajes', color: PALETTE.blue },
  { at: 3, file: 'wsdl:types', label: 'Importa las estructuras (XSD)', color: PALETTE.purple },
  { at: 4, file: 'productos.xsd', label: 'Estructuras de datos de cada mensaje', color: PALETTE.green },
] as const;

export default function SoapWsdlXsd() {
  const step = useStep();
  const isXsd = step >= 4;
  return (
    <ThemedSlide theme={THEME} kicker="SOAP · El contrato" title="WSDL y XSD" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '0.75fr 1.25fr', gap: '2.2vw', marginTop: '1.4vw', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7vw' }}>
          {PARTS.map((part) => {
            const isCurrent = step === part.at;
            const isIndented = part.at === 2 || part.at === 3;
            return (
              <motion.div key={part.at} initial={false}
                animate={{ opacity: step >= part.at ? (isCurrent ? 1 : 0.5) : 0, x: step >= part.at ? 0 : -30 }}
                transition={{ duration: 0.45 }}
                style={{ marginLeft: isIndented ? '1.6vw' : 0, padding: '0.7vw 1vw', borderRadius: 10, border: `2px solid ${part.color}`, background: isCurrent ? `${part.color}1f` : C.panel }}>
                <div style={{ fontFamily: C.mono, fontSize: '0.95vw', fontWeight: 700, color: part.color }}>{part.at === 4 ? '↳ ' : ''}{part.file}</div>
                <div style={{ fontSize: '1.25vw', marginTop: '0.2vw' }}>{part.label}</div>
              </motion.div>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={isXsd ? 'xsd' : 'wsdl'} initial={{ opacity: 0, rotateY: -25 }} animate={{ opacity: step >= 1 ? 1 : 0.3, rotateY: 0 }} exit={{ opacity: 0, rotateY: 25 }} transition={{ duration: 0.35 }}>
            <GroupCode lines={isXsd ? XSD : WSDL} active={step} path={isXsd ? 'XSD/productos.xsd' : 'Productos.wsdl'} fontSize="0.95vw" />
          </motion.div>
        </AnimatePresence>
      </div>
    </ThemedSlide>
  );
}
