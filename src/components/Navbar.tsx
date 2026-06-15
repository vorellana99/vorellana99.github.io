import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'

import LanguageToggle from './LanguageToggle'

// All nav items are home-route anchors; the blog teaser section links out to /blog.
const LINKS = [
  { key: 'about', to: '/#about' },
  { key: 'background', to: '/#background' },
  { key: 'projects', to: '/#projects' },
  { key: 'blog', to: '/#blog' },
] as const

export default function Navbar() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-white/5 bg-ink-950/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-6">
        <Link to="/" className="font-mono text-sm font-medium text-white">
          VO<span className="text-accent">.</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 font-mono text-sm">
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link to={l.to} className="link-underline">
                  {t(`nav.${l.key}`)}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/#contact"
            className="rounded-md border border-accent/40 px-3.5 py-1.5 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-ink-950"
          >
            {t('nav.contact')}
          </Link>
          <LanguageToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-4 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="text-neutral-300 hover:text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/5 bg-ink-950/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4 font-mono text-sm">
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-neutral-300 hover:text-white"
                >
                  {t(`nav.${l.key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/#contact"
                onClick={() => setOpen(false)}
                className="block py-2 text-accent"
              >
                {t('nav.contact')}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
