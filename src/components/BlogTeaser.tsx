import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'

import Reveal from './Reveal'
import PostCard from './PostCard'
import { postsForLang } from '../blog/posts'

export default function BlogTeaser() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'
  const latest = postsForLang(lang).slice(0, 2)

  if (latest.length === 0) return null

  return (
    <section id="blog" className="section">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="section-label">{t('blog.label')}</p>
            <h2 className="section-title">{t('blog.latest')}</h2>
          </div>
          <Link
            to="/blog"
            className="hidden shrink-0 items-center gap-1 font-mono text-sm text-neutral-300 transition-colors hover:text-accent sm:inline-flex"
          >
            {t('blog.view_all')}
            <ArrowRight size={16} />
          </Link>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {latest.map((post, idx) => (
          <Reveal key={post.slug} delay={idx * 0.07}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </div>

      <Link
        to="/blog"
        className="mt-8 inline-flex items-center gap-1 font-mono text-sm text-neutral-300 transition-colors hover:text-accent sm:hidden"
      >
        {t('blog.view_all')}
        <ArrowRight size={16} />
      </Link>
    </section>
  )
}
