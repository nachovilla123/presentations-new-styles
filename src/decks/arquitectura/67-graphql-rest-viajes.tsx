import { motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Btn } from './parts/apis-colas';
import { Box, C, Note, Packet, PALETTE, Stage, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'GraphQL: REST vs una sola query',
  seccion: 'Integración · APIs',
  steps: 4,
  transition: 'slide',
  notes: 'Ejemplo con la API pública de Star Wars. Queremos el nombre, el año de nacimiento y los títulos de las películas de Luke. Con REST, GET https://swapi.dev/api/people/1 devuelve todos los campos (974 B, 775 ms en la captura) y las películas vienen como URLs: hay que pedir /films/1, /films/2, /films/3 y /films/6 por separado, y cada una trae también campos que no usamos (over-fetching y under-fetching). Con GraphQL (swapi.apis.guru) una sola query devuelve exactamente esa forma (640 B, 189 ms en la captura).',
};

const REST_FIELDS = ['name', 'height', 'mass', 'hair_color', 'skin_color', 'eye_color', 'birth_year', 'gender', 'homeworld', 'films', 'species', 'vehicles', 'starships', 'created', 'edited', 'url'] as const;
const NEEDED = new Set(['name', 'birth_year', 'films']);
const FILMS = [1, 2, 3, 6] as const;
const GAP = 1.5;
const REST_COLOR = PALETTE.green;
const GQL_COLOR = PALETTE.pink;

/** Line that fades in after `delay` seconds; re-runs whenever its key changes. */
function LogLine({ children, delay, color = '#fff' }: { children: ReactNode; delay: number; color?: string }) {
  return (
    <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, duration: 0.3 }} style={{ fontFamily: C.mono, fontSize: '0.9vw', color, lineHeight: 1.5 }}>
      {children}
    </motion.div>
  );
}

function Lane({ title, color, children, stage }: { title: string; color: string; children: ReactNode; stage: ReactNode }) {
  return (
    <div style={{ padding: '0.8vw 1vw', borderRadius: 12, border: `2px solid ${color}`, background: 'rgb(0 0 0 / 0.18)' }}>
      <div style={{ fontWeight: 800, fontSize: '1.4vw', color }}>{title}</div>
      <Stage height="11vh" style={{ marginTop: '0.4vw' }}>{stage}</Stage>
      {children}
    </div>
  );
}

export default function GraphqlRestViajes() {
  const step = useStep();
  const [run, setRun] = useState(0);
  const restRequests = step >= 2 ? 5 : step >= 1 ? 1 : 0;
  // Phases freeze once passed, so later steps don't replay earlier animations.
  const restPhase = Math.min(step, 2);
  const gqlPhase = Math.min(step, 3);

  return (
    <ThemedSlide theme={THEME} kicker="GraphQL · ejemplo" title="Una pantalla, ¿cuántos viajes?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4vw', marginTop: '1vw' }}>
        <Lane
          title="REST"
          color={REST_COLOR}
          stage={
            <>
              <Box label="Cliente" color={REST_COLOR} x="0" y="0" w="26%" h="100%" />
              <Box label="swapi.dev" sub="/api/…" color={REST_COLOR} x="74%" y="0" w="26%" h="100%" />
              {restPhase === 1 && (
                <>
                  <Packet key={`p-${run}`} from={['26%', '30%']} to={['74%', '30%']} color={REST_COLOR} />
                  <Packet key={`pr-${run}`} from={['74%', '70%']} to={['26%', '70%']} color={PALETTE.orange} delay={0.8} />
                </>
              )}
              {step >= 2 && FILMS.map((film, index) => (
                <span key={`${film}-${run}-${restPhase}`}>
                  <Packet from={['26%', '30%']} to={['74%', '30%']} color={REST_COLOR} label={String(film)} delay={index * GAP} duration={0.7} />
                  <Packet from={['74%', '70%']} to={['26%', '70%']} color={PALETTE.orange} delay={index * GAP + 0.75} duration={0.7} />
                </span>
              ))}
            </>
          }
        >
          <div key={`rest-${run}-${restPhase}`} style={{ minHeight: '7.6vw', marginTop: '0.4vw' }}>
            {step >= 1 && <LogLine delay={step === 1 ? 0.1 : 0}>GET /api/people/1 → 974 B</LogLine>}
            {step >= 2 && FILMS.map((film, index) => (
              <LogLine key={film} delay={index * GAP + 0.1} color={PALETTE.orange}>GET /api/films/{film}/ → title + 13 campos más</LogLine>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.2vw 0.6vw', marginTop: '0.4vw', opacity: step >= 1 ? 1 : 0.15, transition: 'opacity 0.5s' }}>
            {REST_FIELDS.map((field) => {
              const isNeeded = NEEDED.has(field);
              return (
                <span key={field} style={{ fontFamily: C.mono, fontSize: '0.82vw', color: isNeeded ? C.accent : C.dim, fontWeight: isNeeded ? 700 : 400, textDecoration: isNeeded ? 'none' : 'line-through' }}>
                  {field}{field === 'films' ? ' [URLs]' : ''}
                </span>
              );
            })}
          </div>
        </Lane>
        <Lane
          title="GraphQL"
          color={GQL_COLOR}
          stage={
            <>
              <Box label="Cliente" color={GQL_COLOR} x="0" y="0" w="26%" h="100%" isDim={step < 3} />
              <Box label="/graphql" sub="un endpoint" color={GQL_COLOR} x="74%" y="0" w="26%" h="100%" isDim={step < 3} />
              {step >= 3 && (
                <span key={`g-${run}-${gqlPhase}`}>
                  <Packet from={['26%', '30%']} to={['74%', '30%']} color={GQL_COLOR} label="Q" duration={0.9} />
                  <Packet from={['74%', '70%']} to={['26%', '70%']} color={PALETTE.teal} delay={0.9} duration={0.9} />
                </span>
              )}
            </>
          }
        >
          <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0.12 }} style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '0.8vw', marginTop: '0.5vw' }}>
            <pre style={{ margin: 0, fontFamily: C.mono, fontSize: '0.85vw', lineHeight: 1.35, color: GQL_COLOR }}>{`{
  person(personID: 1) {
    name
    birthYear
    filmConnection {
      films { title }
    }
  }
}`}</pre>
            <pre style={{ margin: 0, fontFamily: C.mono, fontSize: '0.85vw', lineHeight: 1.35, color: PALETTE.teal }}>{`"name": "Luke Skywalker",
"birthYear": "19BBY",
"films": [
  { "title": "A New Hope" },
  { "title": "The Empire Strikes Back" },
  { "title": "Return of the Jedi" },
  { "title": "Revenge of the Sith" } ]`}</pre>
          </motion.div>
        </Lane>
      </div>
      <div style={{ display: 'flex', gap: '1vw', alignItems: 'center', marginTop: '0.8vw' }}>
        <div style={{ flex: 1 }}>
          <Note k={step >= 4 ? 'RESULTADO' : step >= 3 ? 'GRAPHQL' : 'REST'} color={step >= 3 ? GQL_COLOR : REST_COLOR}>
            {[
              'Necesitamos 3 datos de Luke. ¿Cuántos viajes hacen falta?',
              'Un GET trae 16 campos: usamos 3 (over-fetching). Y las películas vienen como URLs…',
              '…así que hacen falta 4 GET más, uno por película (under-fetching).',
              'Una sola query: la respuesta tiene exactamente la forma pedida.',
              `REST: ${restRequests} viajes y datos de más · GraphQL: 1 viaje, 640 B, la forma justa.`,
            ][Math.min(step, 4)]}
          </Note>
        </div>
        {step >= 1 && <Btn onClick={() => setRun((value) => value + 1)} style={{ marginTop: '1.2vw' }}>↻ repetir</Btn>}
      </div>
    </ThemedSlide>
  );
}
