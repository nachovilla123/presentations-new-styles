import { motion } from 'motion/react';
import { useState } from 'react';
import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { ArrowMarker } from './parts/clean-hex';
import { C, PALETTE, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Puertos y adaptadores',
  seccion: 'Arquitectura Hexagonal',
  steps: 3,
  transition: 'slide',
  notes: 'Simulación: un pedido entra por un adaptador de la aplicación (UI, otro programa, un test o un script), llega al dominio a través de un puerto, la lógica de negocio lo procesa y sale por otro puerto hacia un adaptador de infraestructura (la base de datos). Probá cambiar los adaptadores con los botones: la lógica de negocio y los puertos no cambian. Se propone que nuestro núcleo de dominio sea visto como una API con contratos bien especificados. Se definen puertos o puntos de entrada e interfaces (adaptadores) para que otros módulos (UI, BBDD, Test) puedan implementarlas y comunicarse con la capa de negocio sin que ésta deba saber el origen de la conexión. Puerto: definición de una interfaz pública. Adapter: especialización de un puerto para un contexto concreto. (Los nombres RegistrarPedido / RepositorioPedidos son un ejemplo.)',
};

const DRIVING = [
  { id: 'ui', label: 'Usuario (UI web)', adapter: 'WebController' },
  { id: 'api', label: 'Otro programa', adapter: 'RestController' },
  { id: 'test', label: 'Test automatizado', adapter: 'PedidoTest' },
  { id: 'cli', label: 'Script', adapter: 'ScriptCli' },
] as const;

const DRIVEN = [
  { id: 'pg', label: 'PostgreSQL', adapter: 'PostgresPedidos' },
  { id: 'mem', label: 'En memoria', adapter: 'PedidosEnMemoria' },
] as const;

const Y = 104;
const X = { adapterIn: 40, portIn: 128, logic: 212, portOut: 296, adapterOut: 384 } as const;
const HOPS: { from: number; to: number; isReply?: boolean }[] = [
  { from: X.adapterIn, to: X.portIn },
  { from: X.portIn, to: X.logic },
  { from: X.logic, to: X.portOut },
  { from: X.portOut, to: X.adapterOut },
  { from: X.adapterOut, to: X.logic, isReply: true },
  { from: X.logic, to: X.adapterIn, isReply: true },
];

const HEXAGON = '114,104 160,8 264,8 310,104 264,200 160,200';

function Node({ x, w, label, sub, color, fill = '#16203a' }: { x: number; w: number; label: string; sub?: string; color: string; fill?: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={Y - 19} width={w} height={38} rx={6} fill={fill} stroke={color} strokeWidth={1.4} />
      <text x={x} y={sub ? Y - 2 : Y + 3.5} textAnchor="middle" fill="#fff" fontSize={9} fontWeight={700}>{label}</text>
      {sub && <text x={x} y={Y + 10} textAnchor="middle" fill={color} fontSize={7.4} fontFamily={C.mono}>{sub}</text>}
    </g>
  );
}

function Picker<T extends { id: string; label: string }>({ title, options, value, onChange, color }: { title: string; options: readonly T[]; value: string; onChange: (id: T['id']) => void; color: string }) {
  return (
    <div>
      <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, marginBottom: '0.35vw' }}>{title}</div>
      <div style={{ display: 'flex', gap: '0.4vw', flexWrap: 'wrap' }}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={(event) => { onChange(option.id); event.currentTarget.blur(); }}
            style={{ cursor: 'pointer', font: 'inherit', fontSize: '0.95vw', fontWeight: 600, padding: '0.3vw 0.7vw', borderRadius: 7, border: `1.5px solid ${color}`, background: option.id === value ? color : 'transparent', color: option.id === value ? '#0f1626' : '#fff' }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HexagonalPuertos() {
  const [drivingId, setDrivingId] = useState<(typeof DRIVING)[number]['id']>('ui');
  const [drivenId, setDrivenId] = useState<(typeof DRIVEN)[number]['id']>('pg');
  const driving = DRIVING.find((option) => option.id === drivingId) ?? DRIVING[0];
  const driven = DRIVEN.find((option) => option.id === drivenId) ?? DRIVEN[0];
  const tick = useTick(750, `${drivingId}-${drivenId}`);
  const phase = tick % 8;
  const hop = phase < HOPS.length ? HOPS[phase] : null;
  const LOG = [
    `${driving.adapter} traduce el pedido`,
    'entra por el puerto RegistrarPedido',
    'la lógica de negocio valida y decide',
    'sale por el puerto RepositorioPedidos',
    `${driven.adapter} guarda el pedido`,
    'la respuesta vuelve por el mismo camino',
  ];
  const logLine = Math.min(phase, LOG.length - 1);

  return (
    <ThemedSlide theme={THEME} kicker="Arquitectura Hexagonal · cambiá los adaptadores" title="Puertos y adaptadores" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: '2vw', marginTop: '0.4vw', alignItems: 'center' }}>
        <svg viewBox="-8 -14 444 232" style={{ width: '100%', maxHeight: '44vh', overflow: 'visible' }}>
          <defs>
            <ArrowMarker id="hex-dep" color={C.accent} />
          </defs>
          <polygon points={HEXAGON} fill="rgb(255 209 102 / 0.07)" stroke={PALETTE.yellow} strokeWidth={1.4} />
          <text x={212} y={26} textAnchor="middle" fill={PALETTE.yellow} fontSize={9} fontWeight={800} letterSpacing={1}>DOMINIO</text>
          <text x={X.adapterIn} y={50} textAnchor="middle" fill={PALETTE.blue} fontSize={8.5} fontWeight={800} letterSpacing={0.8}>APLICACIÓN</text>
          <text x={X.adapterOut} y={50} textAnchor="middle" fill={PALETTE.purple} fontSize={8.5} fontWeight={800} letterSpacing={0.8}>INFRAESTRUCTURA</text>

          {/* Dependencies: every arrow points towards the domain's contracts. */}
          <path d={`M ${X.adapterIn} ${Y - 20} V ${Y - 32} H ${X.portIn} V ${Y - 21}`} fill="none" stroke={C.accent} strokeWidth={1.3} markerEnd="url(#hex-dep)" strokeDasharray="3 2" />
          <path d={`M ${X.adapterOut} ${Y - 20} V ${Y - 32} H ${X.portOut} V ${Y - 21}`} fill="none" stroke={C.accent} strokeWidth={1.3} markerEnd="url(#hex-dep)" strokeDasharray="3 2" />
          <text x={(X.adapterIn + X.portIn) / 2} y={Y - 36} textAnchor="middle" fill={C.accent} fontSize={7.5} fontFamily={C.mono}>usa</text>
          <text x={(X.adapterOut + X.portOut) / 2} y={Y - 36} textAnchor="middle" fill={C.accent} fontSize={7.5} fontFamily={C.mono}>implementa</text>

          <motion.g key={driving.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <Node x={X.adapterIn} w={86} label="Adapter" sub={driving.adapter} color={PALETTE.blue} />
          </motion.g>
          <Node x={X.portIn} w={78} label="Puerto" sub="RegistrarPedido" color={PALETTE.teal} fill="#173a35" />
          <Node x={X.logic} w={78} label="Lógica de" sub="negocio" color={PALETTE.yellow} />
          <Node x={X.portOut} w={80} label="Puerto" sub="RepositorioPedidos" color={PALETTE.teal} fill="#173a35" />
          <motion.g key={driven.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <Node x={X.adapterOut} w={90} label="Adapter" sub={driven.adapter} color={PALETTE.purple} />
          </motion.g>

          {hop && (
            <motion.circle
              key={tick}
              r={6.5}
              cy={Y + 30}
              fill={hop.isReply ? C.ok : C.accent}
              initial={{ cx: hop.from, opacity: 0 }}
              animate={{ cx: hop.to, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              style={{ filter: `drop-shadow(0 0 4px ${hop.isReply ? C.ok : C.accent})` }}
            />
          )}
          <line x1={X.adapterIn} y1={Y + 30} x2={X.adapterOut} y2={Y + 30} stroke={C.line} strokeWidth={0.8} strokeDasharray="2 3" />
        </svg>
        <div style={{ display: 'grid', gap: '1vw' }}>
          <Picker title="¿quién usa el dominio?" options={DRIVING} value={drivingId} onChange={setDrivingId} color={PALETTE.blue} />
          <Picker title="¿dónde se guarda?" options={DRIVEN} value={drivenId} onChange={setDrivenId} color={PALETTE.purple} />
          <div style={{ fontFamily: C.mono, fontSize: '0.95vw', display: 'grid', gap: '0.2vw', minHeight: '9vw' }}>
            {LOG.map((line, index) => (
              <div key={index} style={{ color: index === logLine ? (index >= 5 ? C.ok : C.accent) : '#fff', opacity: index === logLine ? 1 : index < logLine ? 0.45 : 0.2 }}>
                {index + 1}. {line}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.3fr', gap: '1vw', marginTop: '0.8vw' }}>
        <Step at={1} effect="rise">
          <div className="card" style={{ padding: '0.8vw 1vw', borderTopColor: PALETTE.teal, fontSize: '1.2vw', lineHeight: 1.35 }}>
            <b style={{ color: PALETTE.teal }}>Puerto:</b> definición de una interfaz pública.
          </div>
        </Step>
        <Step at={2} effect="rise">
          <div className="card" style={{ padding: '0.8vw 1vw', borderTopColor: PALETTE.purple, fontSize: '1.2vw', lineHeight: 1.35 }}>
            <b style={{ color: PALETTE.purple }}>Adapter:</b> especialización de un puerto para un contexto concreto.
          </div>
        </Step>
        <Step at={3} effect="rise">
          <div className="card" style={{ padding: '0.8vw 1vw', fontSize: '1.2vw', lineHeight: 1.35 }}>
            El dominio es <b>una API con contratos</b>: no sabe el origen de la conexión.
          </div>
        </Step>
      </div>
    </ThemedSlide>
  );
}
