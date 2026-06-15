import { useTranslation } from 'react-i18next'
import { MapPin } from 'lucide-react'

import Reveal from './Reveal'
import SkillsStack from './SkillsStack'

export default function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="section">
      <Reveal>
        <p className="section-label">{t('about.label')}</p>
        <h2 className="section-title">{t('about.title')}</h2>
      </Reveal>

      <div className="mt-10 grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <Reveal delay={0.05}>
          <div className="space-y-5 text-base leading-relaxed text-neutral-400 md:text-lg">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p className="flex items-center gap-2 pt-2 font-mono text-sm text-neutral-500">
              <MapPin size={16} className="text-accent" />
              {t('about.based')}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto aspect-square w-full max-w-xs">
            <div className="absolute inset-0 -rotate-3 rounded-2xl border border-accent/30" />
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-ink-800">
              {/* Replace this monogram with a real photo: place it in /public and use an <img>. */}
              <span className="font-mono text-6xl font-semibold text-neutral-700">VO</span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <h3 className="mt-16 text-xl font-semibold tracking-tight text-white">
          {t('about.stack')}
        </h3>
        <div className="mt-6">
          <SkillsStack />
        </div>
      </Reveal>
    </section>
  )
}
