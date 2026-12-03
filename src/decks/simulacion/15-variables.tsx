import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { Box, C, Note, P, Packet, Stage, THEME, useTick } from './parts/ui';

export const meta: SlideMeta = { title: 'Clasificación de variables', seccion: 'Fundamentos', steps: 4, transition: 'slide' };

const NOTES = [
  ['SIEMPRE PRIMERO', 'Todo ejercicio arranca clasificando variables. Exógenas entran al modelo; endógenas se generan adentro.'],
  ['DATO · exógena', 'No la controlás: viene de la realidad como fdp (IA, TA). Se generan valores con la inversa o el rechazo.'],
  ['CONTROL · exógena', 'La elegís vos para probar escenarios: cantidad de puestos N, cajas del súper. Se simula con 2, 3, 4…'],
  ['ESTADO · endógena', 'Sube y baja con cada evento (NS). Relación circular: un evento modifica el estado y el estado condiciona eventos.'],
  ['RESULTADO · endógena', 'Lo que te piden calcular, fruto de exógenas + estado: PPS (permanencia) y PTO (% tiempo ocioso).'],
] as const;

const COLORS = [C.accent, P.data, P.control, P.state, P.result];

export default function Variables() {
  const step = useStep();
  const tick = useTick(800);
  const ns = [0, 1, 2, 3, 2, 1, 2, 1][tick % 8];
  const [key, text] = NOTES[step];

  return (
    <ThemedSlide theme={THEME} kicker="Clasificación de variables" title="Qué entra, qué cambia, qué sale" align="start">
      <Stage height="34vh">
        <div style={{ position: 'absolute', left: 0, top: '-1.2vw', fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>EXÓGENAS</div>
        <div style={{ position: 'absolute', left: '34%', top: '-1.2vw', fontFamily: C.mono, fontSize: '0.95vw', color: C.dim }}>ENDÓGENAS (adentro del modelo)</div>
        <Box label="Datos" sub="f(IA) · f(TA) · no controlables" color={P.data} x="0" y="6%" w="24%" isDim={step < 1} />
        <Box label="Control" sub="N puestos · lo elegís vos" color={P.control} x="0" y="58%" w="24%" isDim={step < 2} />
        <motion.div animate={{ opacity: step >= 3 ? 1 : 0.25 }} style={{ position: 'absolute', left: '34%', top: '4%', width: '34%', height: '88%', border: `2px dashed ${C.line}`, borderRadius: 16, padding: '1vw', boxSizing: 'border-box' }}>
          <div style={{ fontWeight: 800, fontSize: '1.25vw', color: P.state }}>Estado · NS</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5vw', height: '8vw', marginTop: '1vw' }}>
            {Array.from({ length: 3 }).map((_, index) => (
              <motion.div key={index} animate={{ scale: index < ns ? 1 : 0.2, opacity: index < ns ? 1 : 0.2 }} style={{ width: '2.6vw', height: '2.6vw', borderRadius: '50%', background: P.state }} />
            ))}
            <motion.span key={ns} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ fontFamily: C.mono, fontWeight: 700, fontSize: '2.6vw', marginLeft: '1vw', color: P.state }}>NS={ns}</motion.span>
          </div>
          <div style={{ fontFamily: C.mono, fontSize: '0.95vw', color: C.dim, marginTop: '0.6vw' }}>evento ⟲ estado ⟲ evento</div>
        </motion.div>
        <Box label="Resultado" sub="PPS · PTO" color={P.result} x="76%" y="32%" w="24%" isDim={step < 4} />
        {step >= 1 && <Packet key={`d-${tick}`} from={['24%', '20%']} to={['34%', '30%']} color={P.data} label="IA" duration={0.7} />}
        {step >= 2 && <Packet key={`c-${tick}`} from={['24%', '72%']} to={['34%', '62%']} color={P.control} label="N" duration={0.7} />}
        {step >= 4 && <Packet key={`r-${tick}`} from={['68%', '48%']} to={['76%', '48%']} color={P.result} duration={0.7} />}
      </Stage>
      <Note k={key} color={COLORS[step]}>{text}</Note>
    </ThemedSlide>
  );
}
