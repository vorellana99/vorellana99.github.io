import type { Project } from './types'

// PLACEHOLDER DATA — replace with your real projects.
export const projects: Project[] = [
  {
    title: 'RAG Knowledge Assistant',
    description: {
      en: 'A retrieval-augmented chatbot that answers questions over private documents with cited sources, semantic search and streaming responses.',
      es: 'Un chatbot con RAG que responde preguntas sobre documentos privados con fuentes citadas, búsqueda semántica y respuestas en streaming.',
    },
    stack: ['Python', 'LangChain', 'OpenAI', 'pgvector', 'FastAPI'],
    link: '#',
    repo: 'https://github.com/vorellana99',
  },
  {
    title: 'Realtime Analytics Dashboard',
    description: {
      en: 'A full-stack dashboard visualizing live metrics with websockets, server-side aggregation and an accessible, responsive UI.',
      es: 'Un dashboard full-stack que visualiza métricas en vivo con websockets, agregación en el servidor y una UI accesible y responsiva.',
    },
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
    link: '#',
    repo: 'https://github.com/vorellana99',
  },
  {
    title: 'ML Model Serving Platform',
    description: {
      en: 'A lightweight platform to deploy, version and monitor ML models behind a unified API with autoscaling and observability.',
      es: 'Una plataforma ligera para desplegar, versionar y monitorear modelos de ML detrás de una API unificada con autoescalado y observabilidad.',
    },
    stack: ['Python', 'PyTorch', 'Docker', 'Kubernetes', 'Prometheus'],
    link: '#',
    repo: 'https://github.com/vorellana99',
  },
]
