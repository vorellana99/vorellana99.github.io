import type { Experience } from './types'

// PLACEHOLDER DATA — replace with your real experience.
export const experience: Experience[] = [
  {
    company: 'TechCorp AI',
    role: {
      en: 'AI Engineer',
      es: 'Ingeniero de IA',
    },
    start: '2024',
    end: 'present',
    description: {
      en: 'Design and ship LLM-powered features: retrieval-augmented generation pipelines, evaluation harnesses and production inference services serving thousands of daily requests.',
      es: 'Diseño y despliego funcionalidades basadas en LLMs: pipelines de RAG, sistemas de evaluación y servicios de inferencia en producción que atienden miles de solicitudes diarias.',
    },
    stack: ['Python', 'PyTorch', 'LangChain', 'FastAPI', 'PostgreSQL'],
  },
  {
    company: 'Startup Labs',
    role: {
      en: 'Full Stack Developer',
      es: 'Desarrollador Full Stack',
    },
    start: '2022',
    end: '2024',
    description: {
      en: 'Built and maintained web applications end-to-end — from database design and REST/GraphQL APIs to responsive React frontends and CI/CD automation.',
      es: 'Construí y mantuve aplicaciones web de principio a fin — desde el diseño de bases de datos y APIs REST/GraphQL hasta frontends responsivos en React y automatización CI/CD.',
    },
    stack: ['TypeScript', 'React', 'Node.js', 'Docker', 'AWS'],
  },
  {
    company: 'Freelance',
    role: {
      en: 'Software Developer',
      es: 'Desarrollador de Software',
    },
    start: '2021',
    end: '2022',
    description: {
      en: 'Delivered custom websites and automation tools for small businesses, focusing on clean UX, performance and maintainable code.',
      es: 'Entregué sitios web a medida y herramientas de automatización para pequeñas empresas, con foco en UX limpia, rendimiento y código mantenible.',
    },
    stack: ['JavaScript', 'Next.js', 'Tailwind CSS', 'Supabase'],
  },
]
