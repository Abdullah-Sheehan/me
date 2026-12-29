// Frame for each home section: small label + big heading + content.
import { motion } from 'framer-motion'
import { reveal } from '../lib/motion.js'

export function Section({ id, label, title, children, className = '' }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="wrap">
        <motion.div {...reveal} className="mb-10 sm:mb-14">
          <p className="label mb-3">{label}</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-[42px] sm:leading-[1.08]">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  )
}
