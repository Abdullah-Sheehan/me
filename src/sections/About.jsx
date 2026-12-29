// About section. Text: content/about.json.
import { motion } from 'framer-motion'
import { about, sections } from '../content/index.js'
import { Section } from '../components/Section.jsx'
import { reveal } from '../lib/motion.js'

export function About() {
  return (
    <Section id="about" label={sections.about.label} title={sections.about.title}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
        <motion.div {...reveal} className="max-w-2xl space-y-4">
          <p className="text-xl leading-relaxed sm:text-[22px] sm:leading-snug">{about.paragraphs[0]}</p>
          {about.paragraphs.slice(1).map((p) => <p key={p.slice(0, 20)} className="text-[17px] leading-relaxed text-muted">{p}</p>)}
        </motion.div>
        <motion.dl {...reveal} className="card divide-y divide-line overflow-hidden">
          {about.glance.map((g) => (
            <div key={g.k} className="grid gap-1 px-6 py-4 transition hover:bg-accent/5">
              <dt className="font-mono text-[12.5px] text-accent-ink">{g.k}</dt>
              <dd className="font-medium">{g.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </Section>
  )
}
