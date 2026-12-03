import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { CompareTable, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'REST vs SOAP',
  seccion: 'Integración',
  steps: 5,
  transition: 'slide',
  notes: 'Comparación REST vs SOAP, de a dos filas por paso. Formato: REST XML/JSON, SOAP solo XML. Llamada: REST sincrónica, SOAP asincrónica o sincrónica. Interfaz: REST fijas y simples, SOAP dinámicas y complejas. Descripción del servicio: REST documentación, SOAP WSDL. Acoplamiento: REST bajo, SOAP alto. Protocolos: REST HTTP, SOAP HTTP/SMTP/TCP. Seguridad: REST HTTPS, SOAP WS-Security. Estado: REST sin estado (stateless), SOAP con estado. Tipo de aplicación: REST web y mobile, SOAP enterprise. Público: REST general, SOAP específico.',
};

const ROWS = [
  ['Formato de intercambio', 'XML / JSON', 'XML'],
  ['Llamada / respuesta', 'Sincrónica', 'Asincrónica / sincrónica'],
  ['Interfaz', 'Fijas y simples', 'Dinámicas y complejas'],
  ['Descripción del servicio', 'Documentación', 'WSDL'],
  ['Acoplamiento', 'Bajo', 'Alto'],
  ['Protocolos', 'HTTP', 'HTTP / SMTP / TCP'],
  ['Seguridad', 'HTTPS', 'WS-Security'],
  ['Manejo de estados', 'Sin estado (stateless)', 'Con estado'],
  ['Tipo de aplicación', 'Web · Mobile', 'Enterprise'],
  ['Público', 'General', 'Específico'],
] as const;

export default function RestVsSoap() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Integración · APIs web" title="REST vs SOAP" align="start">
      <CompareTable head={['Característica', 'REST', 'SOAP']} rows={ROWS} visibleRows={step * 2} />
    </ThemedSlide>
  );
}
