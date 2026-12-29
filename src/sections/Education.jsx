// Education section. Text: content/education.json.
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education, sections } from '../content/index.js'
import { Section } from '../components/Section.jsx'
import { reveal } from '../lib/motion.js'

export function Education() {
  return (
    <Section id="education" label={sections.education.label} title={sections.education.title} className="border-y border-line bg-surface/40">
      <div className="grid gap-4">
        {education.map((e, i) => (
          <motion.div key={e.degree} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}
            className="card card-hover flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-ink"><GraduationCap size={20} /></span>
              <div>
                <h3 className="text-lg font-semibold">{e.degree}</h3>
                <p className="mt-0.5 text-muted">{e.school}</p>
              </div>
            </div>
            <div className="pl-[60px] sm:pl-0 sm:text-right">
              <p className="font-display text-xl font-semibold text-accent-ink">{e.result}</p>
              {e.note && <p className="font-mono text-[12.5px] text-muted">{e.note}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
