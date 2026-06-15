import type { ComponentType } from 'react'

export type Lang = 'en' | 'es'

export type PostFrontmatter = {
  title: string
  date: string
  excerpt: string
  tags?: string[]
}

/** A single localized post, ready to render. */
export type Post = PostFrontmatter & {
  slug: string
  lang: Lang
  Component: ComponentType
}

type MdxModule = {
  frontmatter: PostFrontmatter
  default: ComponentType
}

type Variant = PostFrontmatter & { Component: ComponentType }
type Group = { slug: string } & Partial<Record<Lang, Variant>>

// Eagerly import every .mdx file under src/content/blog.
// Files follow the convention "<slug>.<lang>.mdx" (e.g. building-rag-systems.en.mdx).
const modules = import.meta.glob<MdxModule>('../content/blog/*.mdx', { eager: true })

const FILE_RE = /^(.+)\.(en|es)\.mdx$/

// Group every language variant under its shared slug.
const groups = new Map<string, Group>()
for (const [path, mod] of Object.entries(modules)) {
  const file = path.split('/').pop()!
  const match = file.match(FILE_RE)
  if (!match) continue
  const [, slug, lang] = match as [string, string, Lang]

  const group = groups.get(slug) ?? { slug }
  group[lang] = { ...mod.frontmatter, Component: mod.default }
  groups.set(slug, group)
}

function pickVariant(group: Group, lang: Lang): Post | undefined {
  const other: Lang = lang === 'en' ? 'es' : 'en'
  const variant = group[lang] ?? group[other]
  if (!variant) return undefined
  const resolvedLang: Lang = group[lang] ? lang : other
  return { slug: group.slug, lang: resolvedLang, ...variant }
}

/** All posts for the given language (falls back to the other language per post), newest first. */
export function getPosts(lang: Lang): Post[] {
  return [...groups.values()]
    .map((g) => pickVariant(g, lang))
    .filter((p): p is Post => p !== undefined)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

/** A single post by slug, in the given language (falls back to the other language). */
export function getPost(slug: string, lang: Lang): Post | undefined {
  const group = groups.get(slug)
  return group ? pickVariant(group, lang) : undefined
}

/** Localized date string for the active language. */
export function formatDate(date: string, lang: Lang): string {
  return new Date(date).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
