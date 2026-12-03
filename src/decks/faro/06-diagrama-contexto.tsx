import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { EASE, FaroSlide, SvgIn, useDraw, useShown, Words } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Diagrama de contexto',
  seccion: '2. Cómo funciona',
  transition: 'slide',
  steps: 3,
  notes:
    'Matías · 1:30 — Este es el entorno del producto. [paso 1] El equipo técnico del cliente configura FARO desde la consola: qué repositorio y qué páginas. [paso 2] FARO audita el sitio publicado con un navegador real. Lo que se puede corregir lo resuelve un cálculo, una regla fija o la IA; a la IA solo le mandamos el fragmento de código, nunca el repositorio. [paso 3] La corrección vuelve como Pull Request al repositorio, a través de una GitHub App con permisos mínimos. El equipo revisa, mergea, el sitio se publica, y del otro lado lo usan personas con lector de pantalla, ampliación o teclado. Se lo vamos a mostrar en tres casos: en vivo una URL; en video el circuito completo; y en vivo un error nuevo que FARO detecta y la IA corrige. → Ignacio arranca con el primer caso.',
};

interface CajaProps {
  x: number;
  y: number;
  w: number;
  h: number;
  tit: string;
  sub?: string;
  oscuro?: boolean;
  at?: number;
  delay?: number;
}

function Caja({ x, y, w, h, tit, sub, oscuro = false, at = 0, delay = 0 }: CajaProps) {
  return (
    <SvgIn at={at} delay={delay}>
      <rect x={x} y={y} width={w} height={h} rx="14" fill={oscuro ? '#133553' : '#fff'} stroke={oscuro ? '#133553' : '#cddfe4'} strokeWidth="3" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 6 : h / 2 + 9)} textAnchor="middle" fontSize="29" fontWeight="800" fill={oscuro ? '#fff' : '#133553'}>
        {tit}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 26} textAnchor="middle" fontSize="21" fill={oscuro ? '#90dfde' : '#496f7f'}>
          {sub}
        </text>
      )}
    </SvgIn>
  );
}

interface FlechaProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  txt?: string;
  tx?: number;
  ty?: number;
  anchor?: 'start' | 'middle' | 'end';
  at: number;
  delay?: number;
}

/** La punta viaja con la línea: se anima el extremo, no el trazo. */
function Flecha({ x1, y1, x2, y2, txt, tx, ty, anchor = 'middle', at, delay = 0 }: FlechaProps) {
  const isShown = useShown(at);
  return (
    <g>
      <motion.line
        x1={x1}
        y1={y1}
        stroke="#2f6b73"
        strokeWidth="3.5"
        markerEnd="url(#pf)"
        initial={{ x2: x1, y2: y1, opacity: 0 }}
        animate={isShown ? { x2, y2, opacity: 1 } : { x2: x1, y2: y1, opacity: 0 }}
        transition={{ duration: 0.7, delay: isShown ? delay : 0, ease: EASE }}
      />
      {txt && (
        <motion.text
          x={tx}
          y={ty}
          textAnchor={anchor}
          fontSize="22"
          fill="#2f6b73"
          fontWeight="700"
          stroke="#fff"
          strokeWidth="7"
          paintOrder="stroke"
          initial={{ opacity: 0 }}
          animate={{ opacity: isShown ? 1 : 0 }}
          transition={{ duration: 0.4, delay: isShown ? delay + 0.45 : 0 }}
        >
          {txt}
        </motion.text>
      )}
    </g>
  );
}

export default function DiagramaContexto() {
  const loop = useDraw(3, 0.9, 1.4);
  const isLoopShown = useShown(3);
  return (
    <FaroSlide style={{ padding: '5.5cqw 5cqw 3cqw', gap: '1.2cqw', justifyContent: 'flex-start' }}>
      <p className="t-h2" style={{ paddingLeft: '3cqw' }}>
        <Words text="Dónde actúa FARO" />
      </p>
      <svg
        viewBox="0 0 1600 700"
        style={{ width: '100%', height: 'auto', fontFamily: 'inherit', overflow: 'visible' }}
        role="img"
        aria-label="Diagrama de contexto. El equipo técnico del cliente configura FARO desde la consola. FARO audita el sitio publicado, le pide a la IA propuestas de corrección, y a través de la GitHub App abre Pull Requests e Issues en el repositorio. El equipo los revisa y mergea, el sitio se vuelve a publicar, y las personas con discapacidad lo usan con su tecnología asistiva."
      >
        <defs>
          <marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#2f6b73" />
          </marker>
        </defs>

        {/* FARO por dentro: entra con el slide. */}
        <SvgIn from="fade" delay={0.2}>
          <rect x="520" y="30" width="560" height="440" rx="22" fill="#e8f1f3" stroke="#133553" strokeWidth="4" />
          <text x="800" y="76" textAnchor="middle" fontSize="34" fontWeight="800" fill="#133553">FARO</text>
        </SvgIn>
        <Caja x={555} y={100} w={235} h={100} tit="Consola web" sub="estado e informes" oscuro delay={0.4} />
        <Caja x={810} y={100} w={235} h={100} tit="Remediación" sub="reglas e IA" oscuro delay={0.5} />
        <Caja x={555} y={225} w={235} h={100} tit="API y cola" sub="auditorías en fila" oscuro delay={0.6} />
        <Caja x={810} y={225} w={235} h={100} tit="Auditoría" sub="navegador + WCAG" oscuro delay={0.7} />
        <Caja x={555} y={355} w={490} h={85} tit="GitHub App" sub="lee el código · abre PR e Issues" delay={0.8} />

        {/* Paso 1: quién lo configura. */}
        <Caja x={30} y={95} w={310} h={110} tit="Equipo técnico" sub="del cliente o de la agencia" at={1} />
        <Flecha x1={340} y1={150} x2={550} y2={150} txt="configura" tx={432} ty={136} at={1} delay={0.3} />

        {/* Paso 2: qué audita y a quién le pide ayuda. */}
        <Caja x={1260} y={220} w={310} h={110} tit="Sitio publicado" sub="lo que ve cada visitante" at={2} />
        <Flecha x1={1255} y1={275} x2={1050} y2={275} txt="audita" tx={1168} ty={261} at={2} delay={0.3} />
        <Caja x={1260} y={95} w={310} h={110} tit="Proveedor de IA" sub="propone textos y nombres" at={2} delay={0.7} />
        <Flecha x1={1050} y1={150} x2={1255} y2={150} txt="fragmento" tx={1168} ty={136} at={2} delay={1} />

        {/* Paso 3: la corrección vuelve al repo y llega a las personas. */}
        <Caja x={30} y={345} w={310} h={110} tit="Repositorio" sub="código del sitio, en GitHub" at={3} />
        <Flecha x1={550} y1={397} x2={345} y2={397} txt="PR e Issues" tx={438} ty={383} at={3} delay={0.2} />
        <Flecha x1={185} y1={340} x2={185} y2={210} txt="revisa y mergea" tx={202} ty={282} anchor="start" at={3} delay={0.55} />
        <motion.polyline points="185,455 185,520 1330,520 1330,380" fill="none" stroke="#2f6b73" strokeWidth="3.5" {...loop} />
        <Flecha x1={1330} y1={381} x2={1330} y2={336} at={3} delay={2.2} />
        <motion.text
          x="760"
          y="550"
          textAnchor="middle"
          fontSize="22"
          fill="#2f6b73"
          fontWeight="700"
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoopShown ? 1 : 0 }}
          transition={{ duration: 0.5, delay: isLoopShown ? 1.4 : 0 }}
        >
          cada merge se vuelve a publicar
        </motion.text>
        <Caja x={1160} y={560} w={410} h={120} tit="Personas con discapacidad" sub="lector de pantalla · ampliación · teclado" oscuro at={3} delay={2.5} />
        <Flecha x1={1500} y1={336} x2={1500} y2={555} txt="usan el sitio" tx={1485} ty={450} anchor="end" at={3} delay={2.7} />
      </svg>
    </FaroSlide>
  );
}
