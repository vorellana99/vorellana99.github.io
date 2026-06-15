import { useTranslation } from 'react-i18next'

import Reveal from '../components/Reveal'
import PostCard from '../components/PostCard'
import { postsForLang } from '../blog/posts'

export default function BlogListPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'
  const items = postsForLang(lang)

  return (
    <section className="section min-h-screen pt-32">
      <Reveal>
        <p className="section-label">{t('blog.label')}</p>
        <h1 className="section-title">{t('blog.title')}</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400">
          {t('blog.subtitle')}
        </p>
      </Reveal>

      {items.length === 0 ? (
        <p className="mt-12 text-neutral-500">{t('blog.empty')}</p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.06}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
