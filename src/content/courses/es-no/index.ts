import type { CourseContent } from '../../../types';
import { u1 } from './a1/u1';
import { u2 } from './a1/u2';

/**
 * Muestra funcional Español → Noruego (bokmål), nivel A1 (curso "sample"):
 * 2 unidades, 6 lecciones, ejercicios reales con explicaciones.
 * El noruego tiene TTS en el catálogo (voz nb-NO), así que incluye
 * ejercicios de escucha y dictado.
 */
const esNo: CourseContent = {
  courseId: 'es-no',
  levels: [
    {
      level: 'A1',
      label: 'Principiante: saludar, presentarse, origen/nacionalidad, números, familia y comida básica en noruego.',
      units: [u1, u2],
    },
  ],
};

export default esNo;
