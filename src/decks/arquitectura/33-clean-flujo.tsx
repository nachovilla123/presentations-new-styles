import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { ArrowMarker } from './parts/clean-hex';
import { C, Note, PALETTE, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Flujo de control vs. dependencias',
  seccion: 'Clean Architecture',
  steps: 3,
  transition: 'slide',
  notes: 'Recreación del detalle a la derecha del diagrama de Uncle Bob (Presenter, Controller, Use Case Input/Output Port, Interactor) y del diagrama "Data Flow vs Dependency rule". El dato entra por el Controller, pasa por el caso de uso y sale por el Presenter: el flujo de control va de afuera hacia adentro y vuelve hacia afuera. Pero las dependencias de código siempre apuntan hacia adentro: el Controller usa el Input Port; el Presenter implementa el Output Port que define el caso de uso. Así el caso de uso nunca conoce al Presenter (inversión de dependencias).',
};

const GREEN = PALETTE.teal;
const RED = PALETTE.red;

const BOXES = [
  { id: 'presenter', label: 'Presenter', x: 22, y: 32, color: GREEN },
  { id: 'controller', label: 'Controller', x: 22, y: 152, color: GREEN },
  { id: 'out', label: 'Use Case Output Port', x: 238, y: 32, color: RED },
  { id: 'interactor', label: 'Use Case Interactor', x: 238, y: 92, color: RED },
  { id: 'in', label: 'Use Case Input Port', x: 238, y: 152, color: RED },
] as const;
const W = 126;
const H = 34;

/** Hops of the request, as centre points: Controller → Input Port → Interactor → Output Port → Presenter. */
const HOPS: [number, number][] = [[85, 169], [301, 169], [301, 109], [301, 49], [85, 49]];
const HOP_TEXT = ['Controller recibe el pedido', 'entra al caso de uso por el Input Port', 'el Interactor aplica las reglas', 'sale por el Output Port', 'el Presenter arma la respuesta'];

const DEPENDENCIES = [
  { x1: 148, y1: 169, x2: 236, y2: 169, label: 'usa' },
  { x1: 148, y1: 49, x2: 236, y2: 49, label: 'implementa' },
  { x1: 301, y1: 92, x2: 301, y2: 68, label: '' },
  { x1: 301, y1: 126, x2: 301, y2: 150, label: '' },
] as const;

export default function CleanFlujo() {
  const step = useStep();
  const tick = useTick(900, step >= 1);
  const hop = tick % 6;
  const isFlowing = step >= 1;
  const showDeps = step >= 2;
  return (
    <ThemedSlide theme={THEME} kicker="Clean Architecture · el dato va y vuelve, la dependencia no" title="Flujo vs. dependencia" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2.5vw', marginTop: '1vw', alignItems: 'center' }}>
        <svg viewBox="0 0 400 215" style={{ width: '100%', maxHeight: '58vh', overflow: 'visible' }}>
          <defs>
            <ArrowMarker id="clean-dep" color={C.accent} />
            <ArrowMarker id="clean-flow" color={C.dim} />
          </defs>
          <rect x={6} y={6} width={158} height={200} rx={10} fill={`color-mix(in srgb, ${GREEN} 10%, transparent)`} stroke={GREEN} strokeOpacity={0.5} strokeDasharray="4 3" />
          <rect x={222} y={6} width={172} height={200} rx={10} fill={`color-mix(in srgb, ${RED} 10%, transparent)`} stroke={RED} strokeOpacity={0.5} strokeDasharray="4 3" />
          <text x={85} y={20} textAnchor="middle" fill={GREEN} fontSize={8.5} fontWeight={700}>Adaptadores de interfaz</text>
          <text x={308} y={20} textAnchor="middle" fill={RED} fontSize={8.5} fontWeight={700}>Casos de uso</text>
          {isFlowing && (
            <motion.path
              d="M 60 152 C 150 120, 150 85, 60 68"
              fill="none"
              stroke={C.dim}
              strokeWidth={1}
              strokeDasharray="3 3"
              markerEnd="url(#clean-flow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 }}
            />
          )}
          {isFlowing && <text x={130} y={112} textAnchor="middle" fill={C.dim} fontSize={7}>flujo de control</text>}
          {DEPENDENCIES.map((dep) => (
            <motion.g key={`${dep.x1}-${dep.y1}`} initial={false} animate={{ opacity: showDeps ? 1 : 0 }} transition={{ duration: 0.5 }}>
              <line x1={dep.x1} y1={dep.y1} x2={dep.x2} y2={dep.y2} stroke={C.accent} strokeWidth={2} markerEnd="url(#clean-dep)" />
              {dep.label && <text x={(dep.x1 + dep.x2) / 2} y={dep.y1 - 5} textAnchor="middle" fill={C.accent} fontSize={7.5} fontFamily={C.mono}>{dep.label}</text>}
            </motion.g>
          ))}
          {BOXES.map((box) => (
            <g key={box.id}>
              <rect x={box.x} y={box.y} width={W} height={H} rx={7} fill="#16203a" stroke={box.color} strokeWidth={1.4} />
              <text x={box.x + W / 2} y={box.y + H / 2 + 3.5} textAnchor="middle" fill="#fff" fontSize={9.5} fontWeight={600}>{box.label}</text>
            </g>
          ))}
          {isFlowing && hop < 4 && (
            <motion.circle
              key={tick}
              r={7}
              fill={C.accent}
              initial={{ cx: HOPS[hop][0], cy: HOPS[hop][1], opacity: 0 }}
              animate={{ cx: HOPS[hop + 1][0], cy: HOPS[hop + 1][1], opacity: 1 }}
              transition={{ duration: 0.75, ease: 'easeInOut' }}
              style={{ filter: `drop-shadow(0 0 4px ${C.accent})` }}
            />
          )}
        </svg>
        <div>
          {isFlowing && (
            <div style={{ fontFamily: C.mono, fontSize: '1.05vw', display: 'grid', gap: '0.35vw' }}>
              {HOP_TEXT.map((text, index) => {
                const current = Math.min(hop, 4);
                return (
                  <div key={text} style={{ color: index === current ? C.accent : '#fff', opacity: index === current ? 1 : index < current ? 0.5 : 0.25, transition: 'opacity 0.3s' }}>
                    {index + 1}. {text}
                  </div>
                );
              })}
            </div>
          )}
          {step === 0 && <Note k="ZOOM">Dos capas del diagrama: los adaptadores (afuera) y los casos de uso (adentro).</Note>}
          {step === 1 && <Note k="FLUJO" color={C.dim}>El dato entra por el Controller y sale por el Presenter: cruza la frontera dos veces.</Note>}
          {step === 2 && <Note k="DEPENDENCIAS" color={C.accent}>Pero las flechas de código apuntan siempre hacia los casos de uso.</Note>}
          {step === 3 && <Note k="¿CÓMO?" color={C.ok}>El caso de uso define el puerto (interfaz) y el Presenter lo implementa: inversión de dependencias.</Note>}
        </div>
      </div>
    </ThemedSlide>
  );
}
