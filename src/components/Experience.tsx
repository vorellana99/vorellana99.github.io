import { useTranslation } from 'react-i18next'

import Reveal from './Reveal'
import { experience } from '../data/experience'

export default function Experience() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'

  return (
    <section id="experience" className="section">
      <Reveal>
        <p className="section-label">{t('experience.label')}</p>
        <h2 className="section-title">{t('experience.title')}</h2>
      </Reveal>

      <ol className="mt-12 space-y-10 border-l border-white/10 pl-6 md:pl-8">
        {experience.map((job, idx) => (
          <li key={`${job.company}-${job.start}`} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-ink-950 bg-accent md:-left-[39px]" />
            <Reveal delay={idx * 0.05}>
              <p className="font-mono text-xs text-neutral-500">
                {job.start} — {job.end === 'present' ? t('experience.present') : job.end}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {job.role[lang]} <span className="text-accent">· {job.company}</span>
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-400 md:text-base">
                {job.description[lang]}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-white/10 bg-ink-800 px-2 py-0.5 font-mono text-xs text-neutral-400"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
