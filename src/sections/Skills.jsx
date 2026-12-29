// Skill groups on the home page. Text: content/skills.json (skills).
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { skills, sections } from '../content/index.js'
import { Section } from '../components/Section.jsx'
import { skillIcons } from '../components/icons.js'
import { reveal } from '../lib/motion.js'
import { Certifications } from './Achievements.jsx'

export function Skills() {
  return (
    <Section id="skills" label={sections.skills.label} title={sections.skills.title} className="border-y border-line bg-surface/40">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => { const I = skillIcons[s.icon]; return (
          <motion.div key={s.group} {...reveal} transition={{ ...reveal.transition, delay: i * 0.07 }} className="card card-hover p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent-ink"><I size={20} /></span>
            <h3 className="mt-5 text-lg font-semibold">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((it) => <li key={it} className={`tag ${it.includes('CSWP') ? 'border-accent/50 text-accent-ink' : 'text-ink/80'}`}>{it}</li>)}
            </ul>
          </motion.div>
        ) })}
      </div>
      <motion.div {...reveal} className="mt-8">
        <a href="#skills-all" className="btn-ghost">{sections.skills.button} <ArrowRight size={18} /></a>
      </motion.div>
      <Certifications />
    </Section>
  )
}
