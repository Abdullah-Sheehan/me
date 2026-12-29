// Home page card that links to the Off the clock page.
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { sections } from '../content/index.js'
import { t } from '../i18n.js'
import { reveal } from '../lib/motion.js'

export function OffClockTeaser() {
  return (
    <section className="py-16 sm:py-20">
      <div className="wrap">
        <motion.a {...reveal} href="#off-the-clock"
          className="card card-hover group flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-2xl">
            <p className="label mb-3">{t('Off the clock')}</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{sections.offClockPage.title}</h2>
            <p className="mt-3 text-muted">{t('Travels, hobbies, random lines I write and a few favourite things, on a page of their own.')}</p>
          </div>
          <span className="btn-ghost shrink-0 self-start sm:self-center">{t('Take a look')} <ArrowRight size={18} className="transition group-hover:translate-x-1" /></span>
        </motion.a>
      </div>
    </section>
  )
}
