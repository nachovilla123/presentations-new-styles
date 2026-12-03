import { motion } from 'motion/react';
import { useState } from 'react';
import type { SlideMeta } from '../../deck';
import { ThemedSlide } from '../../kit';
import { CLEAN_LAYERS, CleanCircles, type CleanLayerId } from './parts/clean-hex';
import { C, THEME } from './parts/ui';

export const meta: SlideMeta = {
  title: 'Las capas, una por una',
  seccion: 'Clean Architecture',
  transition: 'slide',
  notes: 'Slide interactiva: hacé clic en cada anillo (o en los botones) para ver sus responsabilidades. Se iluminan también las capas de las que depende. Entidades: soportan las reglas de negocio, críticas para la funcionalidad; independientes; no conocen nada de las otras capas. Casos de uso: acciones que un usuario puede realizar; interactúan con las Entidades y dependen de ellas, pero no saben nada de las capas externas; no determinan la apariencia del sistema, describen las reglas que gobiernan la interacción entre usuarios y Entidades. Adaptadores de interfaz: puente entre el mundo exterior y los casos de uso y entidades; traductores entre Dominio e Infraestructura; modelos, vistas, presentadores e implementaciones de repositorios. Infraestructura: agentes externos; componentes de E/S (UI, base de datos, dispositivos); la capa más volátil.',
};

export default function CleanCapasExplorar() {
  const [selected, setSelected] = useState<CleanLayerId>('entidades');
  const index = CLEAN_LAYERS.findIndex((layer) => layer.id === selected);
  const layer = CLEAN_LAYERS[index];
  const knows = CLEAN_LAYERS.filter((other) => (layer.knows as readonly string[]).includes(other.id));
  return (
    <ThemedSlide theme={THEME} kicker="Clean Architecture · hacé clic en una capa" title="¿Qué hace cada capa?" align="start">
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '3.5vw', marginTop: '1.2vw', alignItems: 'start' }}>
        <CleanCircles selected={selected} highlighted={layer.knows} onSelect={setSelected} style={{ height: '56vh', width: '56vh' }} />
        <div>
          <div style={{ display: 'flex', gap: '0.5vw', flexWrap: 'wrap' }}>
            {CLEAN_LAYERS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={(event) => { setSelected(option.id); event.currentTarget.blur(); }}
                style={{ cursor: 'pointer', font: 'inherit', fontSize: '1vw', fontWeight: 700, padding: '0.4vw 0.9vw', borderRadius: 8, border: `2px solid ${option.color}`, background: option.id === selected ? option.color : 'transparent', color: option.id === selected ? '#0f1626' : '#fff' }}
              >
                {option.name}
              </button>
            ))}
          </div>
          <motion.div key={selected} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} style={{ marginTop: '1.4vw', padding: '1.2vw 1.4vw', borderRadius: 12, background: C.panel, borderTop: `4px solid ${layer.color}` }}>
            <div style={{ fontSize: '1.9vw', fontWeight: 800, color: layer.color }}>{layer.name}</div>
            <ul style={{ margin: '0.6vw 0 0', paddingLeft: '1.3vw', display: 'grid', gap: '0.5vw', fontSize: '1.3vw', lineHeight: 1.4 }}>
              {layer.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.6vw 1.2vw', marginTop: '1.1vw', fontSize: '1.05vw', alignItems: 'center' }}>
              <span style={{ fontFamily: C.mono, color: C.dim }}>conoce a</span>
              <span style={{ display: 'flex', gap: '0.4vw', flexWrap: 'wrap' }}>
                {knows.length === 0 && <span style={{ color: C.ok, fontWeight: 700 }}>nadie: no depende de nada</span>}
                {knows.map((other) => <span key={other.id} style={{ padding: '0.15vw 0.6vw', borderRadius: 6, border: `1px solid ${other.color}`, color: other.color }}>{other.name}</span>)}
              </span>
              <span style={{ fontFamily: C.mono, color: C.dim }}>volatilidad</span>
              <span style={{ display: 'flex', gap: '0.3vw' }}>
                {[0, 1, 2, 3].map((level) => (
                  <span key={level} style={{ width: '2.4vw', height: '0.7vw', borderRadius: 3, background: level <= index ? layer.color : C.line, transition: 'background 0.3s' }} />
                ))}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </ThemedSlide>
  );
}
