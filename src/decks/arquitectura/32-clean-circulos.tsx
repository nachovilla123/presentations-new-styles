import { motion } from 'motion/react';
import { useStep, type SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { CLEAN_LAYERS, CleanCircles } from './parts/clean-hex';
import { C, Note, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Capas concéntricas y regla de dependencia',
  seccion: 'Clean Architecture',
  steps: 5,
  transition: 'slide',
  notes: 'La representación más común de Clean Architecture es un diagrama de capas circulares concéntricas. Las capas internas representan la lógica del negocio; las externas, los detalles técnicos de implementación. Construimos el diagrama de adentro hacia afuera: Entidades (Enterprise Business Rules), Casos de uso (Application Business Rules), Adaptadores de interfaz (Controllers, Presenters, Gateways) y Frameworks & Drivers (Web, UI, DB, dispositivos, interfaces externas). La regla principal: las dependencias de código sólo pueden ir de los niveles externos hacia adentro, y las capas internas no deben conocer las funciones de las capas externas.',
};

export default function CleanCirculos() {
  const step = useStep();
  const visible = Math.min(step, 4);
  const isRule = step >= 5;
  return (
    <ThemedSlide theme={THEME} kicker="Clean Architecture" title="Capas concéntricas" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4vw', marginTop: '1.4vw', alignItems: 'center' }}>
        <CleanCircles visible={visible} showRule={isRule} style={{ height: '58vh', width: '58vh' }} />
        <div>
          <div style={{ display: 'grid', gap: '0.7vw' }}>
            {CLEAN_LAYERS.map((layer, index) => {
              const isShown = index < visible;
              const isCurrent = index === visible - 1 && !isRule;
              return (
                <motion.div
                  key={layer.id}
                  initial={false}
                  animate={{ opacity: isShown ? (isCurrent || isRule ? 1 : 0.45) : 0, x: isShown ? 0 : 30 }}
                  transition={{ duration: 0.45 }}
                  style={{ display: 'flex', alignItems: 'baseline', gap: '1vw', padding: '0.6vw 1vw', borderRadius: 10, background: isCurrent ? 'rgb(255 255 255 / 0.1)' : 'transparent' }}
                >
                  <span style={{ width: '1.1vw', height: '1.1vw', borderRadius: '50%', background: layer.color, flexShrink: 0, alignSelf: 'center' }} />
                  <span style={{ fontSize: '1.55vw', fontWeight: 700 }}>{layer.name}</span>
                  <span style={{ fontFamily: C.mono, fontSize: '0.9vw', color: C.dim }}>{layer.en}</span>
                </motion.div>
              );
            })}
          </div>
          {step === 0 && <Note k="DIAGRAMA">La representación más común: capas circulares concéntricas.</Note>}
          {step >= 1 && step <= 2 && <Note k="ADENTRO" color={C.accent}>Las capas internas representan la lógica del negocio.</Note>}
          {step >= 3 && step <= 4 && <Note k="AFUERA" color={CLEAN_LAYERS[3].color}>Las capas externas son los detalles técnicos de implementación.</Note>}
          {isRule && (
            <Note k="REGLA" color={C.accent}>
              Las dependencias de código sólo van <b>de afuera hacia adentro</b>. Las capas internas no conocen nada de las externas.
            </Note>
          )}
        </div>
      </div>
    </ThemedSlide>
  );
}
