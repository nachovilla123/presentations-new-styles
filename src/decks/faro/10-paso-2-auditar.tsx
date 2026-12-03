import type { SlideMeta } from '../../deck';
import { Paso } from './parts/Paso';

export const meta: SlideMeta = {
  title: 'Paso 2 · Auditar',
  seccion: '2. Cómo funciona',
  transition: 'fade',
  notes:
    'Joaquín · 0:25 — Con un clic se lanza la auditoría. FARO abre cada página en un navegador real y la revisa contra WCAG 2.2, niveles A y AA. Cortamos la espera: tardó doce minutos. Resultado: 145 problemas en las 12 páginas. Hoy cumple 25 de los 38 criterios que FARO puede medir, un 66 %.',
};

export default function Paso2() {
  return (
    <Paso
      n={2}
      clip="auditar"
      titulo="Correr la auditoría"
      alt="Paso 2: se lanza la auditoría con un clic. Doce minutos después termina: 145 problemas en 12 páginas y 66 % de cumplimiento."
    />
  );
}
