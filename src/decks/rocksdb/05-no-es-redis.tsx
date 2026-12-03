import { Step, type SlideMeta } from '../../deck';
import { C, Title, Slide } from './parts/ui';

export const meta: SlideMeta = { title: '¿Es lo mismo que Redis?', seccion: 'Historia', steps: 1, transition: 'zoom' };

export default function NoEsRedis() {
  return (
    <Slide align="center">
      <p className="sub" style={{ maxWidth: '30ch', fontFamily: 'var(--font-body)', fontSize: '2.4vw', lineHeight: 1.35 }}>
        Entonces, ¿es lo mismo que instalar Redis en el mismo nodo que el servidor de aplicación?
      </p>
      <Step at={1} effect="stamp">
        <div style={{ marginTop: '2vw', color: C.accent }}>
          <Title size="clamp(60px, 12vw, 240px)" color={C.accent}>No.</Title>
        </div>
      </Step>
    </Slide>
  );
}
