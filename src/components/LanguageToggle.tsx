import { useTranslation } from 'react-i18next'

/** Compact ES / EN switch. */
export default function LanguageToggle() {
  const { i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'

  const set = (lng: 'en' | 'es') => i18n.changeLanguage(lng)

  return (
    <div className="flex items-center gap-1 font-mono text-xs">
      <button
        type="button"
        onClick={() => set('es')}
        aria-pressed={lang === 'es'}
        className={`rounded px-1.5 py-0.5 transition-colors ${
          lang === 'es' ? 'text-accent' : 'text-neutral-500 hover:text-neutral-300'
        }`}
      >
        ES
      </button>
      <span className="text-neutral-700">/</span>
      <button
        type="button"
        onClick={() => set('en')}
        aria-pressed={lang === 'en'}
        className={`rounded px-1.5 py-0.5 transition-colors ${
          lang === 'en' ? 'text-accent' : 'text-neutral-500 hover:text-neutral-300'
        }`}
      >
        EN
      </button>
    </div>
  )
}
