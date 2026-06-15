import type { ComponentType } from 'react'

export type PostFrontmatter = {
  title: string
  date: string
  excerpt: string
  tags?: string[]
  lang?: 'en' | 'es'
}

export type Post = PostFrontmatter & {
  slug: string
  Component: ComponentType
}

type MdxModule = {
  frontmatter: PostFrontmatter
  default: ComponentType
}

// Eagerly import every .mdx file under src/content/blog.
const modules = import.meta.glob<MdxModule>('../content/blog/*.mdx', { eager: true })

function slugFromPath(path: string): string {
  return path.split('/').pop()!.replace(/\.mdx$/, '')
}

/** All posts, newest first. */
export const posts: Post[] = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: slugFromPath(path),
    Component: mod.default,
    ...mod.frontmatter,
  }))
  .sort((a, b) => +new Date(b.date) - +new Date(a.date))

/** Posts written in the given language (falls back to all if none match). */
export function postsForLang(lang: 'en' | 'es'): Post[] {
  const matching = posts.filter((p) => !p.lang || p.lang === lang)
  return matching.length > 0 ? matching : posts
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

/** Localized date string for the active language. */
export function formatDate(date: string, lang: 'en' | 'es'): string {
  return new Date(date).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
