import { motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Caption } from './parts/apis-colas';
import { C, PALETTE, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'GraphQL: armá tu query',
  seccion: 'Integración · APIs',
  transition: 'slide',
  notes: 'Slide interactiva: clic en los campos para agregarlos o quitarlos de la query. La respuesta cambia de forma en vivo y siempre refleja exactamente lo pedido. Arranca con la query del ejemplo de la clase: person(personID: 1) { name birthYear filmConnection { films { title } } }. Para comparar: el GET REST de /people/1 pesa 974 B siempre, se use lo que se use.',
};

type PersonField = 'name' | 'birthYear' | 'height' | 'mass' | 'eyeColor' | 'gender' | 'homeworld';
type FilmField = 'title' | 'director' | 'releaseDate';

const PERSON: Record<PersonField, string> = { name: 'Luke Skywalker', birthYear: '19BBY', height: '172', mass: '77', eyeColor: 'blue', gender: 'male', homeworld: 'Tatooine' };
const FILMS: readonly Record<FilmField, string>[] = [
  { title: 'A New Hope', director: 'George Lucas', releaseDate: '1977-05-25' },
  { title: 'The Empire Strikes Back', director: 'Irvin Kershner', releaseDate: '1980-05-17' },
  { title: 'Return of the Jedi', director: 'Richard Marquand', releaseDate: '1983-05-25' },
  { title: 'Revenge of the Sith', director: 'George Lucas', releaseDate: '2005-05-19' },
];
const PERSON_FIELDS: readonly PersonField[] = ['name', 'birthYear', 'height', 'mass', 'eyeColor', 'gender', 'homeworld'];
const FILM_FIELDS: readonly FilmField[] = ['title', 'director', 'releaseDate'];
const REST_BYTES = 974;

function Toggle({ label, isOn, onClick, indent = 0 }: { label: string; isOn: boolean; onClick: () => void; indent?: number }) {
  return (
    <button
      type="button"
      onClick={(event) => { onClick(); event.currentTarget.blur(); }}
      style={{ display: 'flex', alignItems: 'center', gap: '0.6vw', marginLeft: `${indent}vw`, padding: '0.25vw 0.6vw', borderRadius: 6, border: `1px solid ${isOn ? PALETTE.pink : C.line}`, background: isOn ? 'rgb(247 37 133 / 0.18)' : 'transparent', color: isOn ? '#fff' : C.dim, cursor: 'pointer', fontFamily: C.mono, fontSize: '0.95vw', textAlign: 'left' }}
    >
      <span style={{ width: '1vw', height: '1vw', borderRadius: 3, border: `2px solid ${isOn ? PALETTE.pink : C.line}`, background: isOn ? PALETTE.pink : 'transparent', display: 'grid', placeItems: 'center', fontSize: '0.7vw', color: '#0f1626' }}>{isOn ? '✓' : ''}</span>
      {label}
    </button>
  );
}

const panel = { margin: 0, padding: '0.9vw 1vw', borderRadius: 10, background: 'rgb(8 12 24 / 0.75)', border: `1px solid ${C.line}`, fontFamily: C.mono, fontSize: '0.92vw', lineHeight: 1.45, whiteSpace: 'pre' as const, overflow: 'hidden', height: '46vh', boxSizing: 'border-box' as const };

export default function GraphqlQueryBuilder() {
  const [person, setPerson] = useState<ReadonlySet<PersonField>>(new Set(['name', 'birthYear']));
  const [film, setFilm] = useState<ReadonlySet<FilmField>>(new Set(['title']));

  const flip = <T,>(set: ReadonlySet<T>, value: T): Set<T> => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value); else next.add(value);
    return next;
  };

  const personOn = PERSON_FIELDS.filter((field) => person.has(field));
  const filmOn = FILM_FIELDS.filter((field) => film.has(field));

  const queryLines = ['{', '  person(personID: 1) {'];
  personOn.forEach((field) => queryLines.push(field === 'homeworld' ? '    homeworld { name }' : `    ${field}`));
  if (filmOn.length) queryLines.push('    filmConnection {', '      films {', ...filmOn.map((field) => `        ${field}`), '      }', '    }');
  queryLines.push('  }', '}');

  const data: Record<string, unknown> = {};
  personOn.forEach((field) => { data[field] = field === 'homeworld' ? { name: PERSON.homeworld } : PERSON[field]; });
  if (filmOn.length) data.filmConnection = { films: FILMS.map((item) => Object.fromEntries(filmOn.map((field) => [field, item[field]]))) };
  const bytes = JSON.stringify({ data: { person: data } }).length;

  const responseLines = ['{ "data": { "person": {'];
  personOn.forEach((field) => responseLines.push(field === 'homeworld' ? `    "homeworld": { "name": "${PERSON.homeworld}" },` : `    "${field}": "${PERSON[field]}",`));
  if (filmOn.length) {
    responseLines.push('    "filmConnection": { "films": [');
    FILMS.forEach((item) => responseLines.push(`      { ${filmOn.map((field) => `"${field}": "${item[field]}"`).join(', ')} },`));
    responseLines.push('    ] }');
  }
  responseLines.push('} } }');

  return (
    <ThemedSlide theme={THEME} kicker="GraphQL · probalo" title="Pedí exactamente lo que necesitás" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: '14vw 0.85fr 2fr', gap: '1.2vw', marginTop: '1.2vw' }}>
        <div style={{ display: 'grid', gap: '0.35vw', alignContent: 'start' }}>
          <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim }}>person</div>
          {PERSON_FIELDS.map((field) => (
            <Toggle key={field} label={field} isOn={person.has(field)} onClick={() => setPerson((current) => flip(current, field))} />
          ))}
          <div style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim, marginTop: '0.4vw' }}>films</div>
          {FILM_FIELDS.map((field) => (
            <Toggle key={field} label={field} isOn={film.has(field)} indent={0.8} onClick={() => setFilm((current) => flip(current, field))} />
          ))}
        </div>
        <pre style={{ ...panel, color: PALETTE.pink }}>
          <div style={{ color: C.dim, marginBottom: '0.3vw' }}>Query</div>
          {queryLines.join('\n')}
        </pre>
        <pre style={{ ...panel, color: PALETTE.teal, fontSize: '0.8vw' }}>
          <div style={{ color: C.dim, marginBottom: '0.3vw' }}>Response</div>
          {responseLines.join('\n')}
        </pre>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '8vw 1fr', gap: '0.3vw 1vw', alignItems: 'center', marginTop: '1vw', fontFamily: C.mono, fontSize: '0.9vw' }}>
        <span style={{ color: PALETTE.pink }}>GraphQL</span>
        <motion.div animate={{ width: `${Math.min(100, (bytes / REST_BYTES) * 100)}%` }} style={{ height: '1.1vw', borderRadius: 4, background: PALETTE.pink, color: '#0f1626', paddingLeft: '0.4vw', fontWeight: 700, fontSize: '0.8vw', whiteSpace: 'nowrap' }}>{bytes} B</motion.div>
        <span style={{ color: PALETTE.green }}>REST</span>
        <div style={{ width: '100%', height: '1.1vw', borderRadius: 4, background: PALETTE.green, color: '#0f1626', paddingLeft: '0.4vw', fontWeight: 700, fontSize: '0.8vw' }}>{REST_BYTES} B · solo /people/1, siempre 16 campos</div>
      </div>
      <Caption>clic en los campos: la query y la respuesta cambian en vivo</Caption>
    </ThemedSlide>
  );
}
