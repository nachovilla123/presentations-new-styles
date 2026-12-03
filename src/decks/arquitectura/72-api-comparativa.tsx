import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { CompareTable, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'APIs: comparativa',
  seccion: 'Integración · APIs',
  steps: 4,
  transition: 'slide',
  notes: 'REST: sincrónico sobre HTTP; basado en HTTP (estados, métodos, URI); múltiples estándares (OpenAPI, RAML); formato JSON. SOAP: sincrónico/asincrónico sobre HTTP, FTP, SMTP; basado en intercambio de mensajes; estándar de especificación de esquema mediante XML; formato XML. GraphQL: sincrónico/asincrónico sobre HTTP, AMQP, MQTT; intercambio de mensajes; esquema mediante IDL/SDL; formato JSON. gRPC: sincrónico/asincrónico sobre HTTP/2; intercambio de mensajes; especificación Protobuf; formato serializado (protobuf).',
};

const HEAD = ['', 'REST', 'SOAP', 'GraphQL', 'gRPC'] as const;
const ROWS = [
  ['Comunicación', 'Sincrónico · HTTP', 'Sinc./asinc. · HTTP, FTP, SMTP', 'Sinc./asinc. · HTTP, AMQP, MQTT', 'Sinc./asinc. · HTTP/2'],
  ['Modelo', 'Basado en HTTP (estados, métodos, URI)', 'Intercambio de mensajes', 'Intercambio de mensajes', 'Intercambio de mensajes'],
  ['Especificación', 'Múltiples estándares (OpenAPI, RAML)', 'Esquema mediante XML', 'Esquema mediante IDL/SDL', 'Protobuf'],
  ['Formato', 'JSON', 'XML', 'JSON', 'Serializado (protobuf)'],
] as const;

export default function ApiComparativa() {
  const step = useStep();
  return (
    <ThemedSlide theme={THEME} kicker="Integración · APIs" title="Comparativa de APIs" align="start">
      <CompareTable head={HEAD} rows={ROWS} visibleRows={step} highlight={step > 0 ? step - 1 : undefined} />
    </ThemedSlide>
  );
}
