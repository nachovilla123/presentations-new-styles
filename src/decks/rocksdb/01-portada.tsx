import { MaskWords, type SlideMeta } from '../../deck';
import { C, Slide, Tag, Title } from './parts/ui';

export const meta: SlideMeta = { title: 'Portada', seccion: 'RocksDB', transition: 'fade' };

const INTEGRANTES = ['Ibire, Fidel', 'Rodríguez Melgarejo, Marco', 'Thier, Lucas', 'Giachetta, Franco', 'Villarruel, Ignacio Mateo'];

export default function Portada() {
  return (
    <Slide kicker="Bases de datos NoSQL" align="center">
      <Title size="var(--fs-cover)">
        <MaskWords text="RocksDB" delay={0.3} />
      </Title>
      <p className="sub reveal mt-m" style={{ color: C.dim }}>
        Motor de almacenamiento clave-valor embebido y persistente
      </p>
      <div className="chips reveal mt-l">
        {INTEGRANTES.map((nombre) => (
          <Tag key={nombre}>{nombre}</Tag>
        ))}
      </div>
    </Slide>
  );
}
