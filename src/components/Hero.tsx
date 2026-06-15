import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'

import { socials } from '../data/skills'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* soft radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-content px-6"
      >
        <motion.p variants={item} className="font-mono text-sm text-accent">
          {t('hero.greeting')}
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {t('hero.name')}
        </motion.h1>

        <motion.h2
          variants={item}
          className="mt-3 text-2xl font-medium text-neutral-400 sm:text-3xl md:text-4xl"
        >
          {t('hero.role')}
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg"
        >
          {t('hero.tagline')}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft"
          >
            {t('hero.cta_projects')}
          </a>
          <a
            href="/resume.pdf"
            className="rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-white/40 hover:text-white"
          >
            {t('hero.cta_resume')}
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-10 flex items-center gap-5">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-neutral-400 transition-colors hover:text-white"
          >
            <Github size={20} />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-neutral-400 transition-colors hover:text-white"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={`mailto:${socials.email}`}
            aria-label="Email"
            className="text-neutral-400 transition-colors hover:text-white"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-neutral-600 transition-colors hover:text-accent"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  )
}
