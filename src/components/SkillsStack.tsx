import { useTranslation } from 'react-i18next'

import { skills } from '../data/skills'

/** The tech-stack category grid. Meant to be embedded inside another section. */
export default function SkillsStack() {
  const { t } = useTranslation()

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {skills.map((group) => {
        const GroupIcon = group.Icon
        return (
          <div key={group.key} className="h-full rounded-xl border border-white/10 bg-ink-900 p-6">
            <h4 className="flex items-center gap-2 font-mono text-sm text-accent">
              <GroupIcon className="h-4 w-4" />
              {t(`skills.${group.key}`)}
            </h4>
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
        )
      })}
    </div>
  )
}
