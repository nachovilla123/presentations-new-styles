import { animate, motion, MotionConfig, type HTMLMotionProps, type SVGMotionProps, type TargetAndTransition } from 'motion/react';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { useStep } from '../../../deck';
import logoHero from '../assets/logo-hero.png';
import '../faro.css';

export { logoHero };

/** Curva de todo el deck: arranque rápido, frenada larga. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const COLOR = {
  navy: '#133553',
  deep: '#0c2236',
  teal: '#90dfde',
  tealLt: '#b4eae8',
  tealDk: '#2f6b73',
  slate: '#496f7f',
  line: '#cddfe4',
  sky: '#4fc8f4',
} as const;

type Tone = 'light' | 'navy' | 'deep';

const BACKDROP: Record<Tone, string> = { light: '#ffffff', navy: COLOR.navy, deep: COLOR.deep };

interface FaroSlideProps {
  tone?: Tone;
  /** Logo arriba a la derecha. Portada y cierre no lo llevan: ya muestran el logo completo. */
  hasHeader?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Lienzo 16:9 del deck FARO, centrado y con el mismo fondo que el slide alrededor, así en pantalla
 * completa no se ven bandas. Adentro valen las mismas clases y medidas (`cqw`) que el artifact.
 */
export function FaroSlide({ tone = 'light', hasHeader = true, className = '', style, children }: FaroSlideProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="faro-stage" style={{ background: BACKDROP[tone] }}>
        <div className="faro-canvas">
          <div className={`sl sl--${tone} ${className}`} style={style}>
            {children}
          </div>
          {hasHeader && (
            <motion.div
              className={`slhdr${tone === 'light' ? '' : ' slhdr--dark'}`}
              aria-hidden="true"
              initial={{ opacity: 0, y: '-1.5cqw' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            >
              <img src={logoHero} alt="" />
            </motion.div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}

/* ---------------------------------------------------------------------------------------------
   Entradas. `at` es el paso del build (0 = entra junto con el slide); `delay` se suma después.
   --------------------------------------------------------------------------------------------- */

export type From = 'rise' | 'fade' | 'left' | 'right' | 'pop' | 'down' | 'blur';

const FROM: Record<From, TargetAndTransition> = {
  rise: { opacity: 0, y: '2.2cqw' },
  fade: { opacity: 0 },
  left: { opacity: 0, x: '-4cqw' },
  right: { opacity: 0, x: '4cqw' },
  pop: { opacity: 0, scale: 0.6 },
  down: { opacity: 0, y: '-2.2cqw' },
  blur: { opacity: 0, scale: 1.06, filter: 'blur(1.2cqw)' },
};
const SHOWN: TargetAndTransition = { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' };

/** True cuando el build ya llegó al paso `at`. */
export function useShown(at = 0): boolean {
  return useStep() >= at;
}

function transitionFor(from: From, delay: number) {
  return from === 'pop'
    ? { type: 'spring' as const, stiffness: 260, damping: 20, delay }
    : { duration: 0.75, delay, ease: EASE };
}

interface InProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'animate'> {
  at?: number;
  delay?: number;
  from?: From;
}

/** Bloque que aparece en su paso. Ocupa su lugar desde el principio: no hay saltos de layout. */
export function In({ at = 0, delay = 0, from = 'rise', style, children, ...rest }: InProps) {
  const isShown = useShown(at);
  return (
    <motion.div
      {...rest}
      style={{ ...style, pointerEvents: isShown ? undefined : 'none' }}
      initial={FROM[from]}
      animate={isShown ? SHOWN : FROM[from]}
      transition={transitionFor(from, isShown ? delay : 0)}
    >
      {children}
    </motion.div>
  );
}

/** Igual que `In`, pero para un `<p>` (mantiene la semántica y los estilos de párrafo). */
export function InP({ at = 0, delay = 0, from = 'rise', style, children, ...rest }: Omit<HTMLMotionProps<'p'>, 'initial' | 'animate'> & { at?: number; delay?: number; from?: From }) {
  const isShown = useShown(at);
  return (
    <motion.p
      {...rest}
      style={style}
      initial={FROM[from]}
      animate={isShown ? SHOWN : FROM[from]}
      transition={transitionFor(from, isShown ? delay : 0)}
    >
      {children}
    </motion.p>
  );
}

/** Raya teal que se dibuja de izquierda a derecha (o desde el centro en slides centrados). */
export function Rule({ at = 0, delay = 0, style }: { at?: number; delay?: number; style?: CSSProperties }) {
  const isShown = useShown(at);
  return (
    <motion.div
      className="rule"
      style={style}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: isShown ? 1 : 0 }}
      transition={{ duration: 0.9, delay: isShown ? delay : 0, ease: EASE }}
    />
  );
}

/** Título que entra palabra por palabra, cada una subiendo detrás de una máscara. */
export function Words({ text, delay = 0, stagger = 0.06 }: { text: string; delay?: number; stagger?: number }) {
  return (
    <>
      {text.split(' ').map((word, index) => (
        <span key={index} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em', marginBottom: '-0.08em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: delay + index * stagger, ease: EASE }}
          >
            {word}
          </motion.span>
          {index < text.split(' ').length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/* ---------------------------------------------------------------------------------------------
   SVG
   --------------------------------------------------------------------------------------------- */

interface SvgInProps extends Omit<SVGMotionProps<SVGGElement>, 'initial' | 'animate'> {
  at?: number;
  delay?: number;
  /** `pop` escala desde el centro del grupo; `fade` solo aparece; `rise` sube un poco. */
  from?: 'pop' | 'fade' | 'rise';
}

/** Grupo SVG que aparece en su paso. */
export function SvgIn({ at = 0, delay = 0, from = 'pop', style, children, ...rest }: SvgInProps) {
  const isShown = useShown(at);
  const hidden = from === 'pop' ? { opacity: 0, scale: 0.6 } : from === 'rise' ? { opacity: 0, y: 24 } : { opacity: 0 };
  return (
    <motion.g
      {...rest}
      style={{ transformBox: 'fill-box', transformOrigin: 'center', ...style }}
      initial={hidden}
      animate={isShown ? { opacity: 1, scale: 1, y: 0 } : hidden}
      transition={from === 'pop' ? { type: 'spring', stiffness: 220, damping: 19, delay: isShown ? delay : 0 } : { duration: 0.7, delay: isShown ? delay : 0, ease: EASE }}
    >
      {children}
    </motion.g>
  );
}

/** Props de una línea/polilínea que se dibuja sola en su paso. */
export function useDraw(at = 0, delay = 0, duration = 0.9) {
  const isShown = useShown(at);
  return {
    initial: { pathLength: 0, opacity: 0 },
    animate: isShown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    transition: {
      pathLength: { duration, delay: isShown ? delay : 0, ease: EASE },
      opacity: { duration: 0.2, delay: isShown ? delay : 0 },
    },
  } as const;
}

/* ---------------------------------------------------------------------------------------------
   Números
   --------------------------------------------------------------------------------------------- */

const FORMAT = new Intl.NumberFormat('es-AR');

/** Número que cuenta desde 0 cuando `isActive` pasa a true. */
export function Count({ to, isActive = true, delay = 0, duration = 1.4, prefix = '', suffix = '' }: { to: number; isActive?: boolean; delay?: number; duration?: number; prefix?: string; suffix?: string }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!isActive) {
      setValue(0);
      return;
    }
    const controls = animate(0, to, { duration, delay, ease: EASE, onUpdate: (latest) => setValue(Math.round(latest)) });
    return () => controls.stop();
  }, [to, isActive, delay, duration]);
  return (
    <>
      {prefix}
      {FORMAT.format(value)}
      {suffix}
    </>
  );
}
