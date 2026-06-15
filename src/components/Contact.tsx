import { useTranslation } from 'react-i18next'
import { Mail } from 'lucide-react'

import Reveal from './Reveal'
import { socials } from '../data/skills'

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="section text-center">
      <Reveal>
        <p className="section-label">{t('contact.label')}</p>
        <h2 className="section-title mx-auto">{t('contact.title')}</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">
          {t('contact.text')}
        </p>
        <a
          href={`mailto:${socials.email}`}
          className="mt-9 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft"
        >
          <Mail size={18} />
          {t('contact.cta')}
        </a>
      </Reveal>
    </section>
  )
}
