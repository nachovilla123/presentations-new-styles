import { Fragment } from 'react';
import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'GraphQL vs REST',
  seccion: 'Integración · APIs',
  steps: 3,
  transition: 'slide',
  notes: 'GraphQL: una sola petición (un endpoint), el cliente puede depurar la respuesta, autodocumentado desde el desarrollo (el esquema tipado es la documentación). REST: múltiples peticiones (múltiples endpoints), la respuesta viene definida por el backend, se documenta luego del desarrollo (por ejemplo con OpenAPI).',
};

const ROWS = [
  { gql: 'Una sola petición', gqlSub: 'un endpoint', rest: 'Múltiples peticiones', restSub: 'múltiples endpoints' },
  { gql: 'El cliente depura la respuesta', gqlSub: 'pide solo los campos que usa', rest: 'La respuesta la define el backend', restSub: 'viene siempre igual' },
  { gql: 'Autodocumentado', gqlSub: 'el esquema tipado nace con el desarrollo', rest: 'Se documenta luego', restSub: 'después del desarrollo (OpenAPI, RAML…)' },
] as const;

function Cell({ title, sub, color }: { title: string; sub: string; color: string }) {
  return (
    <div style={{ padding: '1vw 1.3vw', borderRadius: 12, background: C.panel, border: `2px solid ${color}` }}>
      <div style={{ fontSize: '1.6vw', fontWeight: 700 }}>{title}</div>
      <div style={{ fontFamily: C.mono, fontSize: '1vw', color: C.dim, marginTop: '0.3vw' }}>{sub}</div>
    </div>
  );
}

export default function GraphqlVsRest() {
  return (
    <ThemedSlide theme={THEME} kicker="GraphQL" title="GraphQL vs REST" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3vw 1fr', gap: '0.9vw 0', marginTop: '1.8vw', alignItems: 'center' }}>
        <div style={{ fontSize: '1.8vw', fontWeight: 800, color: PALETTE.pink, textAlign: 'center' }}>GraphQL</div>
        <div />
        <div style={{ fontSize: '1.8vw', fontWeight: 800, color: PALETTE.green, textAlign: 'center' }}>REST</div>
        {ROWS.map((row, index) => (
          <Fragment key={row.gql}>
            <Step at={index + 1} effect="left"><Cell title={row.gql} sub={row.gqlSub} color={PALETTE.pink} /></Step>
            <Step at={index + 1} effect="pop"><div style={{ textAlign: 'center', fontWeight: 800, color: C.dim, fontSize: '1.2vw' }}>vs</div></Step>
            <Step at={index + 1} effect="right"><Cell title={row.rest} sub={row.restSub} color={PALETTE.green} /></Step>
          </Fragment>
        ))}
      </div>
    </ThemedSlide>
  );
}
