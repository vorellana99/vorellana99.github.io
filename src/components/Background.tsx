import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

import Reveal from './Reveal'
import { experience } from '../data/experience'
import { education } from '../data/education'
import { certifications } from '../data/certifications'

type Tab = 'experience' | 'education' | 'certifications'
const TABS: Tab[] = ['experience', 'education', 'certifications']

export default function Background() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'
  const [tab, setTab] = useState<Tab>('experience')

  return (
    <section id="background" className="section">
      <Reveal>
        <p className="section-label">{t('background.label')}</p>
        <h2 className="section-title">{t('background.title')}</h2>
      </Reveal>

      {/* Tabs */}
      <Reveal delay={0.05}>
        <div
          role="tablist"
          aria-label={t('background.title')}
          className="mt-8 flex flex-wrap gap-2 border-b border-white/10"
        >
          {TABS.map((id) => {
            const active = tab === id
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`relative px-4 py-2.5 font-mono text-sm transition-colors ${
                  active ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {t(`background.tab_${id}`)}
                {active && (
                  <motion.span
                    layoutId="bg-tab-underline"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                  />
                )}
              </button>
            )
          })}
        </div>
      </Reveal>

      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {tab === 'experience' && (
              <ol className="space-y-10 border-l border-white/10 pl-6 md:pl-8">
                {experience.map((job) => (
                  <li key={`${job.company}-${job.start}`} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-ink-950 bg-accent md:-left-[39px]" />
                    <p className="font-mono text-xs text-neutral-500">
                      {job.start} — {job.end === 'present' ? t('background.present') : job.end}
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
                  </li>
                ))}
              </ol>
            )}

            {tab === 'education' && (
              <ol className="space-y-10 border-l border-white/10 pl-6 md:pl-8">
                {education.map((edu) => (
                  <li key={`${edu.institution}-${edu.start}`} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-ink-950 bg-accent md:-left-[39px]" />
                    <p className="font-mono text-xs text-neutral-500">
                      {edu.start} — {edu.end === 'present' ? t('background.present') : edu.end}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {edu.degree[lang]} <span className="text-accent">· {edu.institution}</span>
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-400 md:text-base">
                      {edu.description[lang]}
                    </p>
                  </li>
                ))}
              </ol>
            )}

            {tab === 'certifications' && (
              <ul className="grid gap-4 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <li
                    key={`${cert.name}-${cert.date}`}
                    className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-ink-900 p-5 transition-colors hover:border-accent/40"
                  >
                    <div>
                      <h3 className="font-semibold text-white">{cert.name}</h3>
                      <p className="mt-1 text-sm text-neutral-400">{cert.issuer}</p>
                      <p className="mt-2 font-mono text-xs text-neutral-500">{cert.date}</p>
                    </div>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t('background.view_credential')}
                        className="shrink-0 text-neutral-500 transition-colors hover:text-accent"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
