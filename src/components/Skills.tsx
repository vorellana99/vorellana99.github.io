import { useTranslation } from 'react-i18next'

import Reveal from './Reveal'
import { skills } from '../data/skills'

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="section">
      <Reveal>
        <p className="section-label">{t('skills.label')}</p>
        <h2 className="section-title">{t('skills.title')}</h2>
      </Reveal>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {skills.map((group, idx) => {
          const GroupIcon = group.Icon
          return (
            <Reveal key={group.key} delay={idx * 0.07}>
              <div className="h-full rounded-xl border border-white/10 bg-ink-900 p-6">
                <h3 className="flex items-center gap-2 font-mono text-sm text-accent">
                  <GroupIcon className="h-4 w-4" />
                  {t(`skills.${group.key}`)}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map(({ name, Icon }) => (
                    <li
                      key={name}
                      className="group flex items-center gap-2 rounded-md border border-white/10 bg-ink-800 px-3 py-1.5 text-sm text-neutral-300 transition-colors hover:border-accent/40 hover:text-white"
                    >
                      <Icon className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-accent" />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
