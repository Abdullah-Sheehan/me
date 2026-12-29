// Full skills page (#skills-all). Text: content/skills.json (skillsFull, levels).
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Box } from 'lucide-react'
import { skillsFull, levels, sections } from '../content/index.js'
import { t } from '../i18n.js'
import { skillItemIcons } from '../components/icons.js'

export const levelStyle = {
  professional: 'bg-accent text-on-accent border-accent',
  advanced: 'bg-accent/15 text-accent-ink border-accent/50',
  intermediate: 'text-ink border-line',
  beginner: 'border-dashed text-muted border-line',
  native: 'bg-accent text-on-accent border-accent',
  fluent: 'bg-accent/15 text-accent-ink border-accent/50',
}

export function LevelPill({ id }) {
  const l = levels.find((x) => x.id === id)
  return <span className={`inline-flex h-7 shrink-0 items-center rounded-full border px-3 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] ${levelStyle[id]}`}>{l?.label || id}</span>
}

export function SkillsPage() {
  const [filter, setFilter] = useState('all')
  const groups = skillsFull.map((g) => ({ ...g, items: g.items.filter((it) => filter === 'all' || it.level === filter) })).filter((g) => g.items.length)
  const count = (id) => skillsFull.reduce((n, g) => n + g.items.filter((it) => id === 'all' || it.level === id).length, 0)
  return (
    <div className="wrap pt-28 pb-16 sm:pt-36 lg:pt-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <a href="#skills" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] text-muted hover:text-accent-ink"><ArrowRight size={16} className="rotate-180" /> {sections.skillsPage.back}</a>
        <p className="label mt-6 mb-3">{sections.skillsPage.label}</p>
        <h1 className="text-[38px] font-bold leading-[1.05] tracking-tight sm:text-6xl">{sections.skillsPage.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{sections.skillsPage.intro}</p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label={t('Levels')}>
          {levels.filter((l) => !l.lang).map((l) => (
            <li key={l.id} className="card p-5">
              <LevelPill id={l.id} />
              <p className="mt-3 text-[14.5px] text-muted">{l.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label={t('Filter by level')}>
          {[{ id: 'all', label: t('All') }, ...levels.filter((l) => !l.lang)].map((l) => (
            <button key={l.id} onClick={() => setFilter(l.id)} aria-pressed={filter === l.id}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition ${filter === l.id ? 'border-accent bg-accent text-on-accent' : 'border-line text-muted hover:border-accent hover:text-ink'}`}>
              {l.label}<span className={`font-mono text-[12px] ${filter === l.id ? '' : 'text-muted'}`}>{count(l.id)}</span>
            </button>
          ))}
          <span className="ml-1 font-mono text-[12.5px] text-muted">{t('Levels are self-assessed.')}</span>
        </div>
      </motion.div>

      {groups.map((g) => (
        <section key={g.group} className="mt-14">
          <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{g.group}</h2>
            {g.note && <p className="text-[14.5px] text-muted">{g.note}</p>}
          </div>
          <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {g.items.map((it) => { const I = skillItemIcons[it.icon] || Box; return (
              <motion.li key={it.name} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                className="card card-hover flex gap-4 p-5 sm:p-6" data-level={it.level}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-ink"><I size={22} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold leading-snug">{it.name}</h3>
                    <LevelPill id={it.level} />
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{it.text}</p>
                </div>
              </motion.li>
            ) })}
          </ul>
        </section>
      ))}

      <div className="mt-14 flex flex-wrap gap-3 border-t border-line pt-10">
        <a href="#skills" className="btn-ghost"><ArrowRight size={18} className="rotate-180" /> {sections.skillsPage.back}</a>
        <a href="#contact" className="btn-primary">{t('Ask me about it')} <ArrowRight size={18} /></a>
      </div>
    </div>
  )
}
