import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'

import { formatDate, type Post } from '../blog/posts'

export default function PostCard({ post }: { post: Post }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('es') ? 'es' : 'en'

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col rounded-xl border border-white/10 bg-ink-900 p-6 transition-colors hover:border-accent/40"
    >
      <p className="font-mono text-xs text-neutral-500">{formatDate(post.date, lang)}</p>

      <h3 className="mt-2 text-lg font-semibold text-white">{post.title}</h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">{post.excerpt}</p>

      {post.tags && post.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag} className="font-mono text-xs text-accent/80">
              #{tag}
            </li>
          ))}
        </ul>
      )}

      <span className="mt-5 inline-flex items-center gap-1 font-mono text-sm text-neutral-300 transition-colors group-hover:text-accent">
        {t('blog.read_more')}
        <ArrowUpRight size={16} />
      </span>
    </Link>
  )
}
