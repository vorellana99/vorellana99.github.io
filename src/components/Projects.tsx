import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'

import Reveal from './Reveal'
import { projects } from '../data/projects'

export default function Projects() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'

  return (
    <section id="projects" className="section">
      <Reveal>
        <p className="section-label">{t('projects.label')}</p>
        <h2 className="section-title">{t('projects.title')}</h2>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <Reveal key={project.title} delay={idx * 0.07}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="group flex h-full flex-col rounded-xl border border-white/10 bg-ink-900 p-6 transition-colors hover:border-accent/40"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <div className="flex items-center gap-3 text-neutral-500">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t('projects.code')}
                      className="transition-colors hover:text-white"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t('projects.view')}
                      className="transition-colors hover:text-accent"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">
                {project.description[lang]}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="font-mono text-xs text-accent/80">
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
