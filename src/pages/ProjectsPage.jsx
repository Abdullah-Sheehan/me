// All projects page (#projects-all) with filters. Text: content/projects.json (allProjects).
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Layers } from 'lucide-react'
import { allProjects, sections } from '../content/index.js'
import { t } from '../i18n.js'
import { arts } from '../components/icons.js'

export const projectTypes = [{ id: 'all', label: 'All' }, { id: 'engineering', label: 'Engineering' }, { id: 'earlier', label: 'Earlier' }]

export function ProjectsPage() {
  const [filter, setFilter] = useState('all')
  const list = allProjects.filter((p) => filter === 'all' || p.category === filter)
  const count = (id) => allProjects.filter((p) => id === 'all' || p.category === id).length
  return (
    <div className="wrap pt-28 pb-16 sm:pt-36 lg:pt-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <a href="#projects" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] text-muted hover:text-accent-ink"><ArrowRight size={16} className="rotate-180" /> {sections.projectsPage.back}</a>
        <p className="label mt-6 mb-3">{sections.projectsPage.label}</p>
        <h1 className="text-[38px] font-bold leading-[1.05] tracking-tight sm:text-6xl">{sections.projectsPage.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{sections.projectsPage.intro}</p>
        <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label={t('Filter by type')}>
          {projectTypes.filter((x) => count(x.id)).map((x) => (
            <button key={x.id} onClick={() => setFilter(x.id)} aria-pressed={filter === x.id}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition ${filter === x.id ? 'border-accent bg-accent text-on-accent' : 'border-line text-muted hover:border-accent hover:text-ink'}`}>
              {t(x.label)}<span className={`font-mono text-[12px] ${filter === x.id ? '' : 'text-muted'}`}>{count(x.id)}</span>
            </button>
          ))}
        </div>
      </motion.div>
      <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => { const Art = arts[p.art]; return (
            <motion.article key={p.title} layout initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="group card card-hover flex flex-col overflow-hidden">
              {p.image
                ? <img src={p.image} alt={p.alt || p.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                : Art
                  ? <div className="relative border-b border-line bg-bg p-5 text-ink/80"><div className="blueprint absolute inset-0 opacity-60" style={{ maskImage: 'none' }} aria-hidden="true" /><div className="relative aspect-[16/10]"><Art /></div></div>
                  : <div className="relative grid aspect-[16/10] place-items-center border-b border-line bg-bg"><div className="blueprint absolute inset-0 opacity-60" style={{ maskImage: 'none' }} aria-hidden="true" /><Layers size={44} className="relative text-accent-ink" aria-hidden="true" /></div>}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="label">{t(projectTypes.find((x) => x.id === p.category)?.label || '')}{p.year && ` · ${p.year}`}</p>
                <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{p.title}</h2>
                <p className="mt-1 font-medium text-accent-ink">{p.role}</p>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">{p.tags.map((tg) => <li key={tg} className="tag">{tg}</li>)}</ul>
                {p.link && <a href={p.link} className="btn-primary mt-6 self-start">{t(p.cta || 'Read more')} <ArrowRight size={18} /></a>}
              </div>
            </motion.article>
          ) })}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
