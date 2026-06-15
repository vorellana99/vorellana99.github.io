import type { Localized } from './types'

export type Education = {
  institution: string
  degree: Localized
  start: string
  /** Use the literal "present" to render the localized "Present" label. */
  end: string
  description: Localized
}

// PLACEHOLDER DATA — replace with your real education.
export const education: Education[] = [
  {
    institution: 'Universidad Nacional',
    degree: {
      en: 'B.Sc. in Computer Science',
      es: 'Ingeniería en Ciencias de la Computación',
    },
    start: '2018',
    end: '2023',
    description: {
      en: 'Focus on software engineering, algorithms and machine learning. Final project on applied deep learning.',
      es: 'Énfasis en ingeniería de software, algoritmos y machine learning. Proyecto final sobre deep learning aplicado.',
    },
  },
  {
    institution: 'Online · Self-taught',
    degree: {
      en: 'Continuous learning',
      es: 'Aprendizaje continuo',
    },
    start: '2020',
    end: 'present',
    description: {
      en: 'Ongoing study of AI/ML, distributed systems and modern web development through courses and open-source.',
      es: 'Estudio continuo de IA/ML, sistemas distribuidos y desarrollo web moderno mediante cursos y open-source.',
    },
  },
]
