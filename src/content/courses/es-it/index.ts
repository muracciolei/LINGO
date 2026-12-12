import type { CourseContent } from '../../../types';
import { u1 } from './a1/u1';
import { u2 } from './a1/u2';
import { u3 } from './a1/u3';
import { u4 } from './a1/u4';

/**
 * Curso completo Español → Italiano, nivel A1 (MCER).
 * 4 unidades, 19 lecciones, ejercicios reales con explicaciones.
 */
const esIt: CourseContent = {
  courseId: 'es-it',
  levels: [
    {
      level: 'A1',
      label: 'Principiante: saludar, presentarse, hablar de la familia, necesidades básicas y preguntas sencillas.',
      units: [u1, u2, u3, u4],
    },
  ],
};

export default esIt;
