import { useEffect, useState } from 'react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, Stage } from './parts/ui';

export const meta: SlideMeta = { title: 'Pause, resume y backpressure', seccion: 'Garantías', steps: 2, transition: 'slide' };

const MAX_BUFFER = 12;
const RESUME_AT = 4;

interface State { level: number; paused: boolean; backlog: number }

export default function Backpressure() {
  const step = useStep();
  const [state, setState] = useState<State>({ level: 2, paused: false, backlog: 0 });

  useEffect(() => {
    setState({ level: 2, paused: false, backlog: 0 });
    const drain = step === 0 ? 2 : 0.7; // a healthy warehouse keeps up; a slow one doesn't
    const id = setInterval(() => {
      setState((current) => {
        const incoming = current.paused ? 0 : 2;
        const backlog = current.paused ? current.backlog + 3 : Math.max(0, current.backlog - 1);
        const level = Math.max(0, Math.min(MAX_BUFFER, current.level + incoming - drain));
        const paused = current.paused ? level > RESUME_AT : level >= MAX_BUFFER - 0.5;
        return { level, paused, backlog };
      });
    }, 600);
    return () => clearInterval(id);
  }, [step]);

  const fill = (state.level / MAX_BUFFER) * 100;
  return (
    <ThemedSlide theme="isometric" kicker="Concepto 10" title="Backpressure: pausar para no ahogarse" align="start">
      <Stage height="32vh">
        <Box label="Kafka" sub={`pendientes: ${state.backlog}`} color={C.partitions[0]} x="0" y="4vh" w="16vw" />
        <Box label="Consumer" sub={state.paused ? '⏸ pausado' : '▶ leyendo'} color={state.paused ? C.bad : C.ok} x="24vw" y="4vh" w="16vw" />
        <div style={{ position: 'absolute', left: '49vw', top: '0', width: '12vw', height: '28vh', border: `3px solid ${C.accent}`, borderRadius: 10, overflow: 'hidden', background: C.panel }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill}%`, background: fill > 85 ? C.bad : C.accent, transition: 'height 0.55s, background 0.3s' }} />
          <div style={{ position: 'absolute', top: '0.4vw', width: '100%', textAlign: 'center', fontFamily: C.mono, fontSize: '1vw', fontWeight: 700 }}>BatchBuffer</div>
          <div style={{ position: 'absolute', top: '0', width: '100%', borderTop: `2px dashed ${C.bad}` }} />
        </div>
        <div style={{ position: 'absolute', left: '62.5vw', top: '0', fontFamily: C.mono, fontSize: '1vw', color: C.bad }}>maxBufferSize</div>
        <Box label="Warehouse" sub={step === 0 ? 'rápido' : 'lento'} color={C.partitions[2]} x="76vw" y="4vh" w="16vw" />
        {[[16, 24], [40, 49], [61, 76]].map(([from, to], index) => (
          <div key={index} style={{ position: 'absolute', left: `${from}vw`, top: '9.5vh', width: `${to - from - 0.5}vw`, borderTop: `3px dashed ${state.paused && index < 2 ? C.bad : C.ok}`, opacity: state.paused && index < 2 ? 0.3 : 1 }} />
        ))}
      </Stage>
      {step === 0 && <Note k="FLUJO SANO">Mientras el warehouse absorbe lo que llega, el buffer se mantiene bajo.</Note>}
      {step === 1 && <Note k="PAUSE / RESUME" color={C.bad}>El warehouse es lento: al llegar a maxBufferSize el consumer se pausa (sin desconectarse) y reanuda cuando el buffer baja. El buffer shared cubre muchos topics: pausa todos juntos.</Note>}
      {step === 2 && <Note k="AL APAGAR" color={C.ok}>También se pausa antes de apagar o reiniciar, para vaciar el buffer mientras todavía se puede commitear.</Note>}
    </ThemedSlide>
  );
}
