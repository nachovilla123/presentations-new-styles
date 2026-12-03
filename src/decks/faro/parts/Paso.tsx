import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import clipAprobar from '../assets/clip-aprobar.mp4';
import clipAuditar from '../assets/clip-auditar.mp4';
import clipConectar from '../assets/clip-conectar.mp4';
import clipReauditar from '../assets/clip-reauditar.mp4';
import clipResultados from '../assets/clip-resultados.mp4';
import posterAprobar from '../assets/poster-aprobar.jpg';
import posterAuditar from '../assets/poster-auditar.jpg';
import posterConectar from '../assets/poster-conectar.jpg';
import posterReauditar from '../assets/poster-reauditar.jpg';
import posterResultados from '../assets/poster-resultados.jpg';
import { EASE, FaroSlide, In, InP } from './ui';

const CLIPS = {
  conectar: { src: clipConectar, poster: posterConectar },
  auditar: { src: clipAuditar, poster: posterAuditar },
  resultados: { src: clipResultados, poster: posterResultados },
  aprobar: { src: clipAprobar, poster: posterAprobar },
  reauditar: { src: clipReauditar, poster: posterReauditar },
} as const;

const PASOS = ['Conectar', 'Auditar', 'Resultados', 'Aprobar', 'Re-auditar'] as const;

const PILL = {
  hecho: { background: '#d6ecee', color: '#155e6b' },
  actual: { background: '#155e6b', color: '#fff' },
  pendiente: { background: '#eef3f5', color: '#7f9aa6' },
} as const;

interface PasoProps {
  n: 1 | 2 | 3 | 4 | 5;
  clip: keyof typeof CLIPS;
  titulo: string;
  alt: string;
}

/**
 * Un paso del caso 2: título, la tira de los cinco pasos (el actual se enciende al entrar) y el clip,
 * que arranca solo al llegar al slide y queda congelado en el último cuadro.
 */
export function Paso({ n, clip, titulo, alt }: PasoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    const timer = window.setTimeout(() => void video.play().catch(() => {}), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <FaroSlide style={{ padding: '3.2cqw 5cqw 3cqw', gap: '1.6cqw', justifyContent: 'flex-start' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '2cqw', paddingRight: '7cqw' }}>
        <div>
          <InP className="t-cap tealdk" from="fade" style={{ margin: 0, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800 }}>
            Caso 2 · El circuito completo
          </InP>
          <InP from="left" delay={0.1} style={{ margin: '.3cqw 0 0', fontSize: '2.9cqw', fontWeight: 800, lineHeight: 1.1, whiteSpace: 'nowrap' }}>
            {titulo}
          </InP>
        </div>
        <div style={{ display: 'flex', gap: '.6cqw' }} aria-hidden="true">
          {PASOS.map((paso, index) => {
            const numero = index + 1;
            const estado = numero === n ? 'actual' : numero < n ? 'hecho' : 'pendiente';
            return (
              <motion.span
                key={paso}
                style={{ fontSize: '1.2cqw', fontWeight: 700, padding: '.45cqw .85cqw', borderRadius: '5cqw', whiteSpace: 'nowrap', display: 'inline-block' }}
                initial={estado === 'actual' ? PILL.pendiente : { ...PILL[estado], opacity: 0, y: '-1cqw' }}
                animate={estado === 'actual' ? { ...PILL.actual, scale: [1, 1.12, 1] } : { ...PILL[estado], opacity: 1, y: 0 }}
                transition={estado === 'actual' ? { duration: 0.7, delay: 0.45, ease: EASE } : { duration: 0.5, delay: 0.05 * index, ease: EASE }}
              >
                {numero}. {paso}
              </motion.span>
            );
          })}
        </div>
      </div>
      <In from="blur" delay={0.2} style={{ alignSelf: 'center', display: 'flex' }}>
        <video
          ref={videoRef}
          src={CLIPS[clip].src}
          poster={CLIPS[clip].poster}
          muted
          playsInline
          preload="auto"
          controls
          aria-label={`Video sin audio, con subtítulos. ${alt}`}
          style={{ height: '41cqw', width: 'auto', maxWidth: '100%', aspectRatio: '1920/924', display: 'block', borderRadius: '.8cqw', background: '#0f1115', boxShadow: '0 .4cqw 1.6cqw rgba(19,53,83,.18)' }}
        />
      </In>
    </FaroSlide>
  );
}
