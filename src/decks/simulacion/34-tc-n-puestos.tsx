import { motion } from 'motion/react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { C, Formula, Note, P, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'TC con N puestos', seccion: 'Variantes', transition: 'slide' };

const CALLS = [{ T: 0, TA: 6 }, { T: 1, TA: 4 }, { T: 3, TA: 5 }, { T: 4, TA: 3 }, { T: 9, TA: 4 }, { T: 10, TA: 2 }, { T: 11, TA: 5 }, { T: 18, TA: 3 }];
const COLORS = ['#4cc9f0', '#c77dff', '#ffd166', '#ff9f43', '#f72585', '#7affc9', '#9ad1ff', '#b8f35c'];
const MAX = 24;
const pct = (t: number) => `${(t / MAX) * 100}%`;

interface Job { server: number; start: number; end: number; color: string; T: number; tcs: [number, number] }

const JOBS: Job[] = [];
CALLS.reduce<[number, number]>((tcs, call, index) => {
  const server = tcs[0] <= tcs[1] ? 0 : 1;
  const start = Math.max(call.T, tcs[server]);
  const next: [number, number] = [...tcs];
  next[server] = start + call.TA;
  JOBS.push({ server, start, end: next[server], color: COLORS[index], T: call.T, tcs });
  return next;
}, [0, 0]);

export default function TcNPuestos() {
  const count = (useTick(1300) % (JOBS.length + 3)) + 1;
  const shown = JOBS.slice(0, Math.min(count, JOBS.length));
  const last = shown[shown.length - 1];
  const tcs: [number, number] = [0, 0];
  shown.forEach((job) => { tcs[job.server] = job.end; });

  return (
    <ThemedSlide theme={THEME} kicker="Tiempo comprometido · 2 remiseros" title="Va al que se libera primero" align="start">
      <div style={{ marginTop: '2vw' }}>
        {[0, 1].map((server) => (
          <div key={server} style={{ display: 'flex', alignItems: 'center', gap: '1vw', marginBottom: '1vw' }}>
            <div style={{ width: '9vw', fontFamily: C.mono, fontSize: '1.05vw' }}>Remisero {server + 1}</div>
            <div style={{ position: 'relative', flex: 1, height: '3vw', border: `1px solid ${C.line}`, borderRadius: 8 }}>
              {shown.filter((job) => job.server === server).map((job) => (
                <motion.div key={job.start + job.color} initial={{ width: 0, opacity: 0 }} animate={{ width: pct(job.end - job.start), opacity: 1 }} transition={{ duration: 0.5 }} style={{ position: 'absolute', left: pct(job.start), top: 0, bottom: 0, background: job.color, borderRadius: 6 }} />
              ))}
              <motion.div animate={{ left: pct(tcs[server]) }} transition={{ type: 'spring', stiffness: 120, damping: 16 }} style={{ position: 'absolute', top: '-0.5vw', bottom: '-0.5vw', width: 3, background: P.state }}>
                <span style={{ position: 'absolute', left: '0.4vw', top: '-0.6vw', fontFamily: C.mono, fontSize: '0.95vw', color: P.state, whiteSpace: 'nowrap' }}>TC({server + 1})={tcs[server]}</span>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      {last && (
        <motion.div key={shown.length} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ fontFamily: C.mono, fontSize: '1.2vw', padding: '0.7vw 1vw', borderRadius: 10, background: C.panel, borderLeft: `4px solid ${last.color}` }}>
          Llamada T = {last.T} · TC(1) = {last.tcs[0]}, TC(2) = {last.tcs[1]} → menor: remisero {last.server + 1} · TC({last.server + 1}) = max({last.T}, {last.tcs[last.server]}) + TA = {last.end}
        </motion.div>
      )}
      <Formula color={P.state} style={{ marginTop: '1.2vw' }}>i = argmin TC(i) · TC(i) = max(T, TC(i)) + TA</Formula>
      <Note k="N PUESTOS" color={P.state}>Un TC por puesto. La llegada va al de menor TC (el que se desocupa primero). Dos tipos de llegada (teléfono y presencial) serían dos eventos.</Note>
    </ThemedSlide>
  );
}
