// Leadership roles and earlier work. Text: content/leadership.json.
import { motion } from 'framer-motion'
import { leadership, earlier, sections } from '../content/index.js'
import { Section } from '../components/Section.jsx'
import { reveal } from '../lib/motion.js'

export function Leadership() {
  return (
    <Section id="leadership" label={sections.leadership.label} title={sections.leadership.title}>
      <ol className="relative ml-2 border-l border-line">
        {leadership.map((l, i) => (
          <motion.li key={l.org} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="relative pb-10 pl-8 last:pb-0">
            <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${i === 0 ? 'border-accent bg-accent' : 'border-accent bg-bg'}`} aria-hidden="true" />
            <h3 className="text-xl font-semibold tracking-tight">{l.role}</h3>
            <p className="mt-0.5 font-medium text-accent-ink">{l.org}</p>
            <p className="mt-2 max-w-2xl text-muted">{l.text}</p>
          </motion.li>
        ))}
      </ol>
      <motion.div {...reveal} className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-dashed border-line px-5 py-4 text-[15px]">
        <span className="font-mono text-[13px] text-muted">{sections.leadership.earlier}</span>
        {earlier.map((e) => (
          <span key={e.org}><span className="font-medium">{e.role}, {e.org}</span> <span className="text-muted">· {e.note}</span></span>
        ))}
      </motion.div>
    </Section>
  )
}
