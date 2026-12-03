import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { EASE, FaroSlide, SvgIn, useShown, Words } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Roadmap',
  seccion: '4. A dónde vamos',
  transition: 'slide',
  steps: 3,
  notes:
    'Joaquín · 0:50 — ¿A dónde vamos? Hoy FARO es este faro: audita y corrige. Su luz es el camino que sigue. [paso 1] Primero, auditoría continua del sitio: que FARO lo vigile sin que nadie se lo pida, y que un error nuevo se detecte antes de publicarse. [paso 2] Después, más integraciones y más clientes: lo que necesita una agencia para trabajar con todos sus clientes, y otros repositorios además de GitHub. [paso 3] Y por último, más criterios y menos revisión manual: llegar a lo que hoy todavía necesita a una persona.',
};

/*
 * El faro de FARO, y su haz de luz que se convierte en el camino. Mismos números que el artifact:
 * linterna en (lx, ly), zoom de la torre, pendiente y apertura del haz, ancho del camino y los hitos.
 */
const RM = {
  lx: 260,
  ly: 480,
  esc: 1.3,
  pend: -0.04,
  a0: 22,
  abre: 0.17,
  k: 0.55,
  hitos: [
    [650, 'abajo'],
    [950, 'arriba'],
    [1370, 'abajo'],
  ] as const,
  hoy: [260, 348] as const,
};
const hazC = (x: number) => RM.ly + RM.pend * (x - RM.lx);
const hazA = (x: number) => RM.a0 + RM.abre * (x - RM.lx);
function hazP(k: number, x0: number, x1: number): string {
  const pts: number[][] = [];
  for (let x = x0; x <= x1; x += 50) pts.push([x, hazC(x) - k * hazA(x)]);
  for (let x = x1; x >= x0; x -= 50) pts.push([x, hazC(x) + k * hazA(x)]);
  return pts.map((p) => p.join(',')).join(' ');
}

function Hito({ i, tit, cuando }: { i: number; tit: string; cuando: string }) {
  const isShown = useShown(i + 1);
  const [x, pos] = RM.hitos[i];
  const y = hazC(x);
  const a = hazA(x);
  const abajo = pos === 'abajo';
  const d = abajo ? 1 : -1;
  const borde = abajo ? y + a : hazC(x + 170) - hazA(x + 170) - 8;
  const lineas = tit.split('|');
  const ty = (j: number) => (abajo ? borde + 96 + j * 42 : borde - 66 - (lineas.length - 1 - j) * 42);
  return (
    <g>
      <motion.line
        x1={x}
        y1={y + d * 16}
        x2={x}
        y2={borde + d * 6}
        stroke="#133553"
        strokeWidth="3"
        strokeDasharray="4 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: isShown ? 1 : 0 }}
        transition={{ duration: 0.4, delay: isShown ? 0.25 : 0 }}
      />
      <motion.circle
        cx={x}
        cy={y}
        r="15"
        fill="#4fc8f4"
        stroke="#fff"
        strokeWidth="5"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={{ scale: 0 }}
        animate={{ scale: isShown ? [0, 1.6, 1] : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      />
      <SvgIn at={i + 1} from="rise" delay={0.35}>
        {lineas.map((linea, j) => (
          <text key={linea} x={x} y={ty(j)} textAnchor="middle" fontSize="34" fontWeight="800" fill="#133553">
            {linea}
          </text>
        ))}
        <text x={x} y={abajo ? borde + 46 : borde - 24} textAnchor="middle" fontSize="20" fontWeight="700" letterSpacing="2" fill="#2f6b73">
          {cuando}
        </text>
      </SvgIn>
    </g>
  );
}

/** Faro con el estilo del logo: torre navy con franjas diagonales blancas. */
function Torre() {
  const x = 250;
  return (
    <g transform={`translate(${RM.lx} ${RM.ly}) scale(${RM.esc}) translate(-250 -292)`}>
      <motion.circle
        cx={x}
        cy="292"
        r="120"
        fill="url(#rmGlow)"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.g initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: EASE }}>
        <polygon points={`${x - 36},330 ${x + 36},330 ${x + 66},760 ${x - 66},760`} fill="#133553" />
        <g clipPath="url(#rmTorre)" fill="#fff">
          {[400, 510, 620, 730].map((yy) => (
            <polygon key={yy} points={`${x - 90},${yy + 40} ${x + 90},${yy - 50} ${x + 90},${yy - 15} ${x - 90},${yy + 75}`} />
          ))}
        </g>
        <rect x={x - 52} y="318" width="104" height="14" rx="3" fill="#133553" />
        <motion.rect
          x={x - 30}
          y="262"
          width="60"
          height="56"
          stroke="#133553"
          strokeWidth="6"
          initial={{ fill: '#133553' }}
          animate={{ fill: '#b4eae8' }}
          transition={{ duration: 0.5, delay: 0.7 }}
        />
        <line x1={x - 10} y1="262" x2={x - 10} y2="318" stroke="#133553" strokeWidth="5" />
        <line x1={x + 10} y1="262" x2={x + 10} y2="318" stroke="#133553" strokeWidth="5" />
        <polygon points={`${x - 42},264 ${x + 42},264 ${x},222`} fill="#133553" />
        <line x1={x} y1="222" x2={x} y2="204" stroke="#133553" strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      <path d={`M${x - 150},790 q25,-40 55,-28 q20,-35 55,-22 q30,-30 80,-10 q35,-25 70,5 q30,-10 50,30 z`} fill="#133553" />
    </g>
  );
}

export default function Roadmap() {
  return (
    <FaroSlide style={{ padding: 0, position: 'relative', background: '#fff' }}>
      <p className="t-h2" style={{ position: 'absolute', left: '7cqw', top: '5cqw', margin: 0, zIndex: 1 }}>
        <Words text="¿A dónde vamos?" />
      </p>
      <svg
        viewBox="0 0 1600 900"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        role="img"
        aria-label="Roadmap. El haz de luz del faro se convierte en un camino con tres hitos: auditoría continua del sitio, en el primer semestre de 2027; más integraciones y más clientes, en el segundo semestre de 2027; y más criterios, menos revisión manual, en 2028."
      >
        <defs>
          <linearGradient id="rmHaz" x1={RM.lx} x2="1600" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4fc8f4" stopOpacity=".75" />
            <stop offset="1" stopColor="#4fc8f4" stopOpacity=".18" />
          </linearGradient>
          <linearGradient id="rmCamino" x1={RM.lx} x2="1600" gradientUnits="userSpaceOnUse">
            <stop offset=".12" stopColor="#133553" stopOpacity="0" />
            <stop offset=".33" stopColor="#133553" stopOpacity=".92" />
            <stop offset="1" stopColor="#133553" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id="rmRaya" x1={RM.lx} x2="1600" gradientUnits="userSpaceOnUse">
            <stop offset=".2" stopColor="#fff" stopOpacity="0" />
            <stop offset=".38" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="rmGlow">
            <stop offset="0" stopColor="#4fc8f4" stopOpacity=".55" />
            <stop offset="1" stopColor="#4fc8f4" stopOpacity="0" />
          </radialGradient>
          <clipPath id="rmTorre">
            <polygon points="214,330 286,330 316,760 184,760" />
          </clipPath>
          {/* El haz se enciende desde la linterna hacia la derecha. */}
          <clipPath id="rmLuz">
            <motion.rect
              x={RM.lx}
              y="0"
              height="900"
              initial={{ width: 0 }}
              animate={{ width: 1400 }}
              transition={{ duration: 1.6, delay: 0.8, ease: EASE }}
            />
          </clipPath>
        </defs>
        <g clipPath="url(#rmLuz)">
          <polygon points={hazP(1, RM.lx, 1650)} fill="url(#rmHaz)" />
          <polygon points={hazP(RM.k, RM.lx, 1650)} fill="url(#rmCamino)" />
          <line className="rm-raya" x1={RM.lx} y1={hazC(RM.lx)} x2="1650" y2={hazC(1650)} stroke="url(#rmRaya)" strokeWidth="5" strokeDasharray="26 22" />
        </g>
        <Torre />
        <SvgIn from="rise" delay={1}>
          <text x={RM.hoy[0]} y={RM.hoy[1]} textAnchor="middle" fontSize="28" fontWeight="800" fill="#133553">
            Hoy · MVP
          </text>
        </SvgIn>
        <Hito i={0} tit="Auditoría continua|del sitio" cuando="R4 · 1.ER SEMESTRE 2027" />
        <Hito i={1} tit="Más integraciones|y más clientes" cuando="R5 · 2.º SEMESTRE 2027" />
        <Hito i={2} tit="Más criterios,|menos revisión manual" cuando="R6 · 2028" />
        <motion.text
          x="1556"
          y="882"
          textAnchor="end"
          fontSize="18"
          fontWeight="700"
          letterSpacing="3.5"
          fill="#2f6b73"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          ROADMAP · FECHAS TENTATIVAS
        </motion.text>
      </svg>
    </FaroSlide>
  );
}
