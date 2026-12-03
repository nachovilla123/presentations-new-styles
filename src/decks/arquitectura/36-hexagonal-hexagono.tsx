import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { ArrowMarker, hexPoints, polar } from './parts/clean-hex';
import { C, Note, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'El hexágono: dominio en el centro',
  seccion: 'Arquitectura Hexagonal',
  steps: 4,
  transition: 'slide',
  notes: 'Redibujo del diagrama del hexágono de la clase. Núcleo: Dominio (entidades, eventos, repositorios —como interfaces—, servicios). Alrededor: Aplicación (casos de uso). Afuera: Infraestructura, con los adaptadores concretos: Controladores (HTTP), EntityManager (SQL), MailAdapter (SMTP), RestClient (Rest API), RabbitMQAdapter (message broker). La Arquitectura Hexagonal propone que nuestro dominio sea el núcleo de las capas y que no se acople a nada externo. En lugar de hacer uso explícito, mediante el principio de inversión de dependencias nos acoplamos a contratos (interfaces o puertos) y no a implementaciones concretas.',
};

const CX = 200;
const CY = 138;
const R = [42, 72, 106];
const APOTHEM = R.map((radius) => radius * Math.cos(Math.PI / 6));
const BAND = (APOTHEM[1] + APOTHEM[2]) / 2;

/** Adapters on the outer band: edge direction (degrees, 0 = right), text rotation, and what they talk to. */
const ADAPTERS = [
  { name: 'Controladores', angle: -90, rotate: 0, world: 'HTTP', isBoth: false },
  { name: 'EntityManager', angle: -30, rotate: 60, world: 'SQL', isBoth: true },
  { name: 'MailAdapter', angle: 30, rotate: -60, world: 'SMTP', isBoth: false },
  { name: 'RestClient', angle: 150, rotate: 60, world: 'Rest API', isBoth: false },
  { name: 'RabbitMQAdapter', angle: 210, rotate: -60, world: 'Message broker', isBoth: false },
] as const;

const LAYERS = [
  { color: PALETTE.yellow, title: 'Dominio', text: 'El núcleo: entidades, eventos, repositorios y servicios. No se acopla a nada externo.' },
  { color: PALETTE.red, title: 'Aplicación', text: 'Los casos de uso orquestan el dominio.' },
  { color: PALETTE.blue, title: 'Infraestructura', text: 'Adaptadores concretos: controladores, EntityManager, MailAdapter, RestClient…' },
] as const;

function Layer({ index, isShown }: { index: number; isShown: boolean }) {
  const layer = LAYERS[index];
  return (
    <motion.polygon
      points={hexPoints(CX, CY, R[index])}
      initial={false}
      animate={{ opacity: isShown ? 1 : 0, scale: isShown ? 1 : 0.5 }}
      transition={{ type: 'spring', stiffness: 150, damping: 18 }}
      style={{ transformOrigin: `${CX}px ${CY}px` }}
      fill={`color-mix(in srgb, ${layer.color} 20%, #0f1626)`}
      stroke={layer.color}
      strokeWidth={1.2}
    />
  );
}

export default function HexagonalHexagono() {
  const step = useStep();
  const fade = (at: number) => ({ initial: false as const, animate: { opacity: step >= at ? 1 : 0 }, transition: { duration: 0.45, delay: step >= at ? 0.2 : 0 } });
  return (
    <ThemedSlide theme={THEME} kicker="Arquitectura Hexagonal" title="El dominio es el núcleo" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: '2.5vw', marginTop: '0.6vw', alignItems: 'center' }}>
        <svg viewBox="40 8 320 262" style={{ width: '100%', maxHeight: '62vh', overflow: 'visible' }}>
          <defs>
            <ArrowMarker id="hex-out" color={C.dim} />
          </defs>
          <Layer index={2} isShown={step >= 3} />
          <Layer index={1} isShown={step >= 2} />
          <Layer index={0} isShown={step >= 1} />

          <motion.g {...fade(1)}>
            <text x={CX} y={CY - 16} textAnchor="middle" fill="#fff" fontSize={6.2}>Entidades · Eventos</text>
            <text x={CX} y={CY + 3} textAnchor="middle" fill={PALETTE.yellow} fontSize={10} fontWeight={800}>Dominio</text>
            <text x={CX} y={CY + 18} textAnchor="middle" fill="#fff" fontSize={6.2}>Repositorios · Servicios</text>
          </motion.g>
          <motion.g {...fade(2)}>
            <text x={CX} y={CY - (APOTHEM[0] + APOTHEM[1]) / 2 + 3} textAnchor="middle" fill="#fff" fontSize={7}>Casos de uso</text>
            <text x={CX} y={CY + (APOTHEM[0] + APOTHEM[1]) / 2 + 3} textAnchor="middle" fill={PALETTE.red} fontSize={8.5} fontWeight={800}>Aplicación</text>
          </motion.g>
          <motion.g {...fade(3)}>
            <text x={CX} y={CY + BAND + 3} textAnchor="middle" fill={PALETTE.blue} fontSize={8.5} fontWeight={800}>Infraestructura</text>
            {ADAPTERS.map((adapter) => {
              const [x, y] = polar(CX, CY, BAND, adapter.angle);
              return (
                <text key={adapter.name} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize={6.6} fontFamily={C.mono} transform={`rotate(${adapter.rotate} ${x} ${y})`}>
                  {adapter.name}
                </text>
              );
            })}
          </motion.g>
          {ADAPTERS.map((adapter, index) => {
            const [x1, y1] = polar(CX, CY, APOTHEM[2] + 2, adapter.angle);
            const [x2, y2] = polar(CX, CY, APOTHEM[2] + 30, adapter.angle);
            const [tx, ty] = polar(CX, CY, APOTHEM[2] + 40, adapter.angle);
            const anchor = Math.abs(Math.cos((adapter.angle * Math.PI) / 180)) < 0.2 ? 'middle' : Math.cos((adapter.angle * Math.PI) / 180) > 0 ? 'start' : 'end';
            return (
              <motion.g key={adapter.world} initial={false} animate={{ opacity: step >= 4 ? 1 : 0 }} transition={{ duration: 0.4, delay: step >= 4 ? index * 0.15 : 0 }}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.dim} strokeWidth={1.2} markerEnd="url(#hex-out)" markerStart={adapter.isBoth ? 'url(#hex-out)' : undefined} />
                <text x={tx} y={ty} textAnchor={anchor} dominantBaseline="middle" fill="#fff" fontSize={8} fontWeight={700}>{adapter.world}</text>
              </motion.g>
            );
          })}
        </svg>
        <div style={{ display: 'grid', gap: '0.8vw' }}>
          {LAYERS.map((layer, index) => (
            <motion.div
              key={layer.title}
              initial={false}
              animate={{ opacity: step >= index + 1 ? (step === index + 1 ? 1 : 0.45) : 0, x: step >= index + 1 ? 0 : 30 }}
              transition={{ duration: 0.45 }}
              style={{ padding: '0.7vw 1vw', borderLeft: `4px solid ${layer.color}`, background: C.panel, borderRadius: '0 10px 10px 0' }}
            >
              <div style={{ fontWeight: 800, fontSize: '1.4vw', color: layer.color }}>{layer.title}</div>
              <div style={{ fontSize: '1.15vw', lineHeight: 1.4, marginTop: '0.2vw' }}>{layer.text}</div>
            </motion.div>
          ))}
          {step === 0 && <Note k="IDEA">Ponemos al dominio en el centro y todo lo demás alrededor.</Note>}
          {step >= 4 && (
            <Note k="CONTRATOS" color={C.accent}>
              Por inversión de dependencias, el dominio se acopla a <b>contratos</b> (interfaces o puertos), no a implementaciones concretas.
            </Note>
          )}
        </div>
      </div>
    </ThemedSlide>
  );
}
