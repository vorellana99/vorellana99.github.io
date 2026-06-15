/** A string available in both supported languages. */
export type Localized = {
  en: string
  es: string
}

export type Experience = {
  company: string
  role: Localized
  /** e.g. "2023" — paired with `end` to render a range. */
  start: string
  /** Use the literal "present" to render the localized "Present" label. */
  end: string
  description: Localized
  stack: string[]
}

export type Project = {
  title: string
  description: Localized
  stack: string[]
  /** Live demo / site URL. Optional. */
  link?: string
  /** Source code URL. Optional. */
  repo?: string
}

export type SkillGroup = {
  /** i18n key under "skills" (ai | fullstack | tools). */
  key: 'ai' | 'fullstack' | 'tools'
  items: string[]
}
