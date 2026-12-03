import { Step, type SlideMeta } from '../../deck';
import { Bullet, C, Slide } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Compatibilidad',
  seccion: 'Otras características',
  steps: 2,
  notes: `Software: es una librería escrita en C++, pero también se puede usar desde Java a través de RocksJava. Las versiones nuevas son retrocompatibles: si actualizás la librería, puede leer los archivos que generó una versión anterior, sin migrar datos. Soporta debugging: trae herramientas como ldb (consultar y modificar la base desde la consola) y sst_dump (ver qué hay dentro de un archivo SST).
Hardware: se configura según dónde se guardan los datos. Discos rígidos (conviene leer en bloques grandes y secuenciales), SSD (para lo que fue diseñada), ramfs (todo en memoria) y almacenamiento remoto. La misma librería se adapta al hardware cambiando opciones, sin tocar el código de la aplicación.`,
};

const column = { padding: '1.6vw 1.8vw', borderRadius: 10, border: `2px solid ${C.ink}`, background: C.bg, height: '100%', boxSizing: 'border-box' } as const;
const head = { fontFamily: C.display, fontWeight: 700, letterSpacing: '-0.02em', fontSize: '1.9vw', marginBottom: '0.8vw' } as const;

export default function Compatibilidad() {
  return (
    <Slide kicker="Otras características" title="Compatibilidad" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2vw', marginTop: '2.4vw' }}>
        <Step at={1} effect="left">
          <div style={column}>
            <div style={{ ...head, color: C.accent }}>Software</div>
            <Bullet>Librería escrita en <b>C++</b></Bullet>
            <Bullet>Compatible también con <b>Java</b></Bullet>
            <Bullet>Las nuevas versiones son <b>retrocompatibles</b></Bullet>
            <Bullet>Soporta debugging</Bullet>
          </div>
        </Step>
        <Step at={2} effect="right">
          <div style={column}>
            <div style={{ ...head, color: C.disk }}>Hardware</div>
            <div style={{ fontSize: '1.35vw', color: C.dim, marginBottom: '0.4vw' }}>Cuenta con configuraciones especiales para optimizar la base para trabajar en:</div>
            <Bullet color={C.disk}>Discos rígidos</Bullet>
            <Bullet color={C.disk}>Discos de estado sólido</Bullet>
            <Bullet color={C.ram}>Ramfs (sistemas de archivos en memoria)</Bullet>
            <Bullet color={C.net}>Almacenamiento remoto</Bullet>
          </div>
        </Step>
      </div>
    </Slide>
  );
}
