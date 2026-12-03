import type { SlideMeta } from '../../deck';
import maiolo from './assets/foto-maiolo.jpg';
import nunez from './assets/foto-nunez.jpg';
import ruival from './assets/foto-ruival.jpg';
import verger from './assets/foto-verger.jpg';
import villarruel from './assets/foto-villarruel.jpg';
import { FaroSlide, In, InP, Words } from './parts/ui';

export const meta: SlideMeta = {
  title: 'El equipo',
  seccion: '1. Quiénes somos y qué hicimos',
  transition: 'slide',
  notes: 'Joaquín · 0:35 — Somos cinco. Yo soy Joaquín, el project manager; Manuel fue el scrum master; Julián, el analista funcional y product owner; Matías, el arquitecto; e Ignacio, el tech lead. [Cada uno levanta la mano cuando se lo nombra.]',
};

const PERSONAS = [
  { foto: maiolo, nombre: 'Joaquín Maiolo', rol: 'Project Manager' },
  { foto: verger, nombre: 'Manuel Verger', rol: 'Scrum Master' },
  { foto: ruival, nombre: 'Julián Ruival', rol: 'Analista funcional y Product Owner' },
  { foto: nunez, nombre: 'Matías Nuñez', rol: 'Arquitecto de software' },
  { foto: villarruel, nombre: 'Ignacio Villarruel', rol: 'Desarrollador senior y Tech Lead' },
] as const;

export default function Equipo() {
  return (
    <FaroSlide style={{ padding: '6cqw 8cqw 5cqw', gap: '3cqw', justifyContent: 'flex-start' }}>
      <p className="t-h2">
        <Words text="Grupo 4 · cinco integrantes" />
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '2.4cqw' }}>
        {PERSONAS.map((persona, index) => (
          <In key={persona.nombre} delay={0.35 + index * 0.12} style={{ display: 'flex', flexDirection: 'column', gap: '.9cqw' }}>
            <div style={{ overflow: 'hidden', borderRadius: '1cqw', border: '.15cqw solid #c9dde2' }}>
              <In from="blur" delay={0.35 + index * 0.12}>
                <img src={persona.foto} alt="" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
              </In>
            </div>
            <p style={{ margin: 0, fontSize: '1.9cqw', fontWeight: 800, lineHeight: 1.15 }}>{persona.nombre}</p>
            <InP from="fade" delay={0.75 + index * 0.12} style={{ margin: 0, fontSize: '1.45cqw', color: '#496f7f', lineHeight: 1.2 }}>
              {persona.rol}
            </InP>
          </In>
        ))}
      </div>
    </FaroSlide>
  );
}
