import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'

import { formatDate, getPost } from '../blog/posts'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'

  const post = slug ? getPost(slug, lang) : undefined

  if (!post) {
    return (
      <section className="section min-h-screen pt-32 text-center">
        <p className="text-neutral-400">{t('blog.empty')}</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-1 font-mono text-sm text-accent"
        >
          <ArrowLeft size={16} />
          {t('blog.back')}
        </Link>
      </section>
    )
  }

  const { Component } = post

  return (
    <article className="mx-auto w-full max-w-3xl px-6 pb-24 pt-32">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1 font-mono text-sm text-neutral-400 transition-colors hover:text-accent"
      >
        <ArrowLeft size={16} />
        {t('blog.back')}
      </Link>

      <header className="mt-8 border-b border-white/10 pb-8">
        <p className="font-mono text-xs text-neutral-500">
          {t('blog.published')} · {formatDate(post.date, lang)}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {post.title}
        </h1>
        {post.tags && post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag} className="font-mono text-xs text-accent/80">
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="prose prose-invert mt-10 max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-accent prose-code:text-accent prose-blockquote:border-l-accent">
        <Component />
      </div>
    </article>
  )
}
