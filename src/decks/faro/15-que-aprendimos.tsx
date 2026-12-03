import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import logoExwaiti from './assets/logo-exwaiti.png';
import logoFaro from './assets/logo-faro.png';
import logoUniversal from './assets/logo-universal.png';
import logoUtn from './assets/logo-utn.png';
import { EASE, FaroSlide, SvgIn, useShown, Words } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Qué aprendimos',
  seccion: '3. Qué aprendimos',
  transition: 'slide',
  steps: 4,
  notes:
    'Manuel / Joaquín · 4:00 — En pantalla solo están los tres pilares; los diálogos son una propuesta. Manuel: aprendimos de tres fuentes, y cada una nos corrigió algo que las otras no veían. [paso 1] Manuel, usuarios reales: en el informe UAT, tres personas que usan tecnología asistiva; en el sitio original completaron 2 de 8 tareas; en el corregido, 6 sin ayuda y 7 con una ayuda. TalkBack no anuncia campos que otros lectores sí. [paso 2] Joaquín, un cliente real: piloto con EXWAITI, 41 Pull Requests revisados y ninguno rechazado; hallazgos de 124 a 69 y cumplimiento de 71 a 82 %; 12 mejoras para la consola. [paso 3] Manuel, el equipo: diseñar para que la IA falle; monitorear lo que no controlamos (modelo retirado el 16/08, detectado el 02/10); medir el resultado y no solo corregir; no concentrar el conocimiento (caída de Redis del 04/11). [paso 4] Joaquín, la sinergia: los usuarios nos dijeron qué importa, el cliente si se puede usar, y el equipo aprendió a sostenerlo. FARO está en el medio porque resulta de los tres.',
};

type Punto = readonly [number, number];

const TRI = { T: [800, 130], L: [260, 670], R: [1340, 670] } as const satisfies Record<string, Punto>;

const LOGOS = {
  universal: { src: logoUniversal, prop: 599 / 565 },
  utn: { src: logoUtn, prop: 640 / 360 },
  exwaiti: { src: logoExwaiti, prop: 600 / 549 },
  faro: { src: logoFaro, prop: 839 / 704 },
} as const;

function Logo({ k, cx, cy, h }: { k: keyof typeof LOGOS; cx: number; cy: number; h: number }) {
  const w = h * LOGOS[k].prop;
  return <image href={LOGOS[k].src} x={cx - w / 2} y={cy - h / 2} width={w} height={h} />;
}

/** Lado del triángulo, recortado `a` desde p y `b` desde q para no pisar los logos. Se dibuja solo. */
function Lado({ p, q, a, b, delay }: { p: Punto; q: Punto; a: number; b: number; delay: number }) {
  const isShown = useShown(4);
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const d = Math.hypot(dx, dy);
  const x1 = p[0] + (dx * a) / d;
  const y1 = p[1] + (dy * a) / d;
  const x2 = q[0] - (dx * b) / d;
  const y2 = q[1] - (dy * b) / d;
  const nodo = (x: number, y: number, extra: number) => (
    <motion.circle
      cx={x}
      cy={y}
      r="11"
      fill="#4fc8f4"
      stroke="#133553"
      strokeWidth="5"
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      initial={{ scale: 0 }}
      animate={{ scale: isShown ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 16, delay: isShown ? delay + extra : 0 }}
    />
  );
  return (
    <g>
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#133553"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={isShown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{ pathLength: { duration: 0.8, delay: isShown ? delay : 0, ease: EASE }, opacity: { duration: 0.1, delay: isShown ? delay : 0 } }}
      />
      {nodo(x1, y1, 0)}
      {nodo(x2, y2, 0.7)}
    </g>
  );
}

function Etiqueta({ x, y, anchor, tit, sub }: { x: number; y: number; anchor: 'start' | 'middle'; tit: string; sub: string }) {
  return (
    <>
      <text x={x} y={y} textAnchor={anchor} fontSize="34" fontWeight="800" fill="#133553">{tit}</text>
      <text x={x} y={y + 36} textAnchor={anchor} fontSize="25" fill="#496f7f">{sub}</text>
    </>
  );
}

export default function QueAprendimos() {
  return (
    <FaroSlide style={{ padding: 0, position: 'relative' }}>
      <p className="t-h2" style={{ position: 'absolute', left: '7cqw', top: '5cqw', margin: 0, zIndex: 1 }}>
        <Words text="¿Qué aprendimos?" />
      </p>
      <svg viewBox="0 0 1600 900" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
        <g transform="translate(820 575) scale(.8) translate(-820 -575)">
          <Lado p={TRI.T} q={TRI.L} a={130} b={155} delay={0} />
          <Lado p={TRI.T} q={TRI.R} a={130} b={155} delay={0.15} />
          <Lado p={TRI.L} q={TRI.R} a={195} b={195} delay={0.3} />

          <SvgIn at={1}>
            <Logo k="universal" cx={TRI.T[0]} cy={TRI.T[1]} h={180} />
          </SvgIn>
          <SvgIn at={1} from="rise" delay={0.2}>
            <Etiqueta x={920} y={122} anchor="start" tit="Usuarios reales" sub="Informe UAT" />
          </SvgIn>

          <SvgIn at={2}>
            <Logo k="exwaiti" cx={TRI.R[0]} cy={TRI.R[1]} h={160} />
          </SvgIn>
          <SvgIn at={2} from="rise" delay={0.2}>
            <Etiqueta x={TRI.R[0]} y={805} anchor="middle" tit="Un cliente real" sub="Piloto con EXWAITI" />
          </SvgIn>

          <SvgIn at={3}>
            <Logo k="utn" cx={TRI.L[0]} cy={TRI.L[1]} h={200} />
          </SvgIn>
          <SvgIn at={3} from="rise" delay={0.2}>
            <Etiqueta x={TRI.L[0]} y={805} anchor="middle" tit="El equipo" sub="Lecciones del proyecto" />
          </SvgIn>

          <SvgIn at={4} delay={0.9}>
            <Logo k="faro" cx={800} cy={450} h={320} />
          </SvgIn>
        </g>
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
          LECCIONES APRENDIDAS
        </motion.text>
      </svg>
    </FaroSlide>
  );
}
