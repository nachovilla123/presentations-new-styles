import { Step, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Arquitectura Hexagonal: por qué',
  seccion: 'Arquitectura Hexagonal',
  steps: 5,
  transition: 'slide',
  notes: 'Arquitectura Hexagonal (Alistair Cockburn, también llamada "puertos y adaptadores"). Motivación: la "infiltración" de lógica de negocio en la interfaz de usuario, el alto acoplamiento con los medios persistentes (base de datos), la dificultad de hacer pruebas automatizadas, entre otros. Objetivo: permitir que la lógica de negocio de una aplicación sea usada de la misma forma por usuarios, otros programas, pruebas automatizadas o scripts; y permitir desarrollar y probar de forma aislada de sus eventuales dispositivos y bases de datos en tiempo de ejecución.',
};

const PROBLEMS = [
  { icon: '⤵', text: <>“Infiltración” de <b>lógica de negocio</b> en la interfaz de usuario</> },
  { icon: '⛓', text: <>Alto acoplamiento con los <b>medios persistentes</b> (base de datos)</> },
  { icon: '✕', text: <>Dificultad para hacer <b>pruebas automatizadas</b></> },
] as const;

const GOALS = [
  { text: <>Que la lógica de negocio se use <b>de la misma forma</b> desde usuarios, otros programas, pruebas automatizadas o scripts.</>, chips: ['usuarios', 'programas', 'tests', 'scripts'] },
  { text: <>Desarrollar y probar <b>aislado</b> de los dispositivos y bases de datos que use en tiempo de ejecución.</>, chips: ['sin UI', 'sin BD real'] },
] as const;

const label = { fontFamily: C.mono, fontSize: '1vw', fontWeight: 700, letterSpacing: '0.06em', marginBottom: '0.8vw' } as const;

export default function HexagonalPorQue() {
  return (
    <ThemedSlide theme={THEME} kicker="Arquitectura Hexagonal" title="¿Qué problema resuelve?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: '3vw', marginTop: '2vw' }}>
        <div>
          <div style={{ ...label, color: C.bad }}>MOTIVACIÓN</div>
          <div style={{ display: 'grid', gap: '0.9vw' }}>
            {PROBLEMS.map((problem, index) => (
              <Step key={index} at={index + 1} effect="left">
                <div style={{ display: 'flex', gap: '1vw', alignItems: 'center', padding: '0.9vw 1.1vw', borderRadius: 10, background: 'rgb(255 107 107 / 0.1)', border: `1px solid rgb(255 107 107 / 0.45)` }}>
                  <span style={{ fontSize: '1.8vw', color: C.bad, width: '2.2vw', textAlign: 'center' }}>{problem.icon}</span>
                  <span style={{ fontSize: '1.4vw', lineHeight: 1.35 }}>{problem.text}</span>
                </div>
              </Step>
            ))}
          </div>
        </div>
        <div>
          <div style={{ ...label, color: C.ok }}>OBJETIVO</div>
          <div style={{ display: 'grid', gap: '1.1vw' }}>
            {GOALS.map((goal, index) => (
              <Step key={index} at={index + 4} effect="right">
                <div className="card" style={{ padding: '1.1vw 1.3vw', borderTopColor: PALETTE.teal }}>
                  <div style={{ fontSize: '1.45vw', lineHeight: 1.4 }}>{goal.text}</div>
                  <div style={{ display: 'flex', gap: '0.5vw', marginTop: '0.8vw', flexWrap: 'wrap' }}>
                    {goal.chips.map((chip) => (
                      <span key={chip} style={{ fontFamily: C.mono, fontSize: '0.95vw', padding: '0.2vw 0.7vw', borderRadius: 6, border: `1px solid ${PALETTE.teal}`, color: PALETTE.teal }}>{chip}</span>
                    ))}
                  </div>
                </div>
              </Step>
            ))}
          </div>
        </div>
      </div>
    </ThemedSlide>
  );
}
