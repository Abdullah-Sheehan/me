// Research interests. Text: content/research.json.
import { motion } from 'framer-motion'
import { research, sections } from '../content/index.js'
import { Section } from '../components/Section.jsx'
import { researchIcons } from '../components/icons.js'
import { reveal } from '../lib/motion.js'

export function Research() {
  return (
    <Section id="research" label={sections.research.label} title={sections.research.title} className="border-t border-line">
      <div className="grid gap-5 md:grid-cols-2">
        {research.map((r, i) => { const I = researchIcons[r.icon] || researchIcons.layers; return (
          <motion.div key={r.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="card card-hover p-7 sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent-ink"><I size={22} /></span>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight">{r.title}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{r.text}</p>
          </motion.div>
        ) })}
      </div>
    </Section>
  )
}
