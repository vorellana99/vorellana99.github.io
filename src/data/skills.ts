import type { SkillGroup } from './types'

export const skills: SkillGroup[] = [
  {
    key: 'ai',
    items: [
      'Python',
      'PyTorch',
      'TensorFlow',
      'LLMs',
      'RAG',
      'LangChain',
      'Hugging Face',
      'scikit-learn',
      'Pandas',
    ],
  },
  {
    key: 'fullstack',
    items: [
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'Tailwind CSS',
      'FastAPI',
      'PostgreSQL',
      'GraphQL',
      'REST',
    ],
  },
  {
    key: 'tools',
    items: ['Docker', 'Kubernetes', 'AWS', 'Git', 'CI/CD', 'Linux'],
  },
]

// Social / contact links — update with your real profiles.
export const socials = {
  github: 'https://github.com/vorellana99',
  linkedin: 'https://www.linkedin.com/in/victor-orellana/',
  email: 'vorellana99@gmail.com',
}
