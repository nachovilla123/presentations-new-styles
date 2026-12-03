import { FaroSlide, InP, Rule, Words } from './ui';

interface DemoProps {
  caso: string;
  titulo: string;
  bajada: string;
  etiqueta?: string;
}

/**
 * Separador de demo: fondo navy, número de caso y una línea. Le avisa al jurado que ahora se mira
 * la consola, y a quien maneja la notebook que tiene que cambiar. El haz de luz barre el fondo.
 */
export function Demo({ caso, titulo, bajada, etiqueta = 'Demo en vivo' }: DemoProps) {
  return (
    <FaroSlide tone="navy">
      <div className="beamline" />
      <InP className="t-cap teal" from="left" style={{ letterSpacing: '.18em', textTransform: 'uppercase', fontWeight: 700, position: 'relative' }}>
        {etiqueta} · {caso}
      </InP>
      <p className="t-h1" style={{ maxWidth: '70cqw', position: 'relative' }}>
        <Words text={titulo} delay={0.15} />
      </p>
      <Rule delay={0.55} />
      <InP className="t-h3 muted-d" delay={0.7} style={{ maxWidth: '70cqw', fontWeight: 500, position: 'relative' }}>
        {bajada}
      </InP>
    </FaroSlide>
  );
}
