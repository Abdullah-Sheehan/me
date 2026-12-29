// Featured projects on the home page + "See all projects". Text: content/projects.json (projects).
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { projects, sections } from '../content/index.js'
import { t } from '../i18n.js'
import { Section } from '../components/Section.jsx'
import { arts } from '../components/icons.js'
import { reveal } from '../lib/motion.js'

export function Projects() {
  return (
    <Section id="projects" label={sections.projects.label} title={sections.projects.title} className="border-y border-line bg-surface/40">
      <div className="grid gap-8">
        {projects.map((p, i) => { const Art = arts[p.art]; return (
          <motion.article key={p.title} {...reveal} className={`group card card-hover grid overflow-hidden lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
            {p.image ? (
              <div className="relative flex items-center overflow-hidden border-b border-line bg-bg lg:border-b-0 lg:border-r">
                <img src={p.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
                <img src={p.image} alt={p.alt || p.title} loading="lazy" className="relative aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
              </div>
            ) : (
            <div className="relative border-b border-line bg-bg p-6 text-ink/80 lg:border-b-0 lg:border-r">
              <div className="blueprint absolute inset-0 opacity-60" style={{ maskImage: 'none' }} aria-hidden="true" />
              <div className="relative aspect-[16/10]"><Art /></div>
              <p className="relative mt-2 min-h-[18px] font-mono text-[12px] text-muted">{p.art === 'rover' ? t('Hover to drive it') : ''}</p>
            </div>
            )}
            <div className="flex flex-col p-7 sm:p-10">
              <p className="label mb-3">{p.role}</p>
              <h3 className="text-2xl font-semibold leading-tight tracking-tight sm:text-[28px]">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                {p.tags.map((t) => <li key={t} className="tag">{t}</li>)}
              </ul>
              {p.caseStudy && <a href={p.caseStudy} className="btn-primary mt-7 self-start">{t('Read the case study')} <ArrowRight size={18} /></a>}
            </div>
          </motion.article>
        ) })}
      </div>
      <motion.div {...reveal} className="mt-10 flex justify-center">
        <a href="#projects-all" className="btn-ghost">{sections.projects.button} <ArrowRight size={18} /></a>
      </motion.div>
    </Section>
  )
}
