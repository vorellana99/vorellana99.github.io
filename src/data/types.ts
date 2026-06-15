import type { ComponentType } from 'react'

/** A string available in both supported languages. */
export type Localized = {
  en: string
  es: string
}

/** Any icon component that accepts a className (react-icons or lucide-react). */
export type IconComponent = ComponentType<{ className?: string }>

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

export type Skill = {
  name: string
  Icon: IconComponent
}

export type SkillGroup = {
  /** i18n key under "skills" (ai | fullstack | tools). */
  key: 'ai' | 'fullstack' | 'tools'
  /** Icon shown next to the category title. */
  Icon: IconComponent
  items: Skill[]
}
