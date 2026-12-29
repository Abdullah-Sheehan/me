// First screen: name, taglines, photo, buttons. Text: content/profile.json.
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { profile, socials } from '../content/index.js'
import { t } from '../i18n.js'
import { socialIcons } from '../components/icons.js'

export function Typing({ words }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    if (reduce) return
    const w = words[i]
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1)
      else if (!del) setDel(true)
      else if (n > 0) setN(n - 1)
      else { setDel(false); setI((i + 1) % words.length) }
    }, !del && n === w.length ? 1600 : del ? 40 : 85)
    return () => clearTimeout(t)
  }, [n, del, i, words, reduce])
  if (reduce) return <span>{words.join(' · ')}</span>
  return (
    <span aria-label={words.join(', ')}>
      <span aria-hidden="true">{words[i].slice(0, n)}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  )
}

export function TiltPhoto() {
  const reduce = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 })
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5)
  }
  return (
    <motion.div onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="relative rounded-[22px] border border-line bg-surface p-2 sm:rounded-[28px] sm:p-3">
      <img src={profile.photo} alt={t('Portrait of Abdullah Ibne Nasiruddin')} width="438" height="456"
        className="aspect-[438/456] w-full rounded-[16px] object-cover sm:rounded-[20px]" />
      {['-left-2 -top-2 border-l border-t', '-right-2 -top-2 border-r border-t', '-left-2 -bottom-2 border-l border-b', '-right-2 -bottom-2 border-r border-b'].map((c) => (
        <span key={c} className={`absolute h-6 w-6 border-accent ${c}`} aria-hidden="true" />
      ))}
    </motion.div>
  )
}

export function Hero() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <section id="top" onPointerMove={onMove} className="hero relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-28">
      <div className="ember-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-8 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <p className="label mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{t('Mechanical Engineering @ BUET')}</span>
            <span className="text-muted">{t('Mechanical Division Lead, Team Interplanetar')}</span>
          </p>
          <h1 className="text-[40px] font-bold leading-[1.04] tracking-tight sm:text-[44px] md:text-[54px] lg:text-[68px]">
            Abdullah Ibne <span className="grad-text">Nasiruddin</span>
          </h1>
          <p className="mt-5 min-h-[1.75em] font-mono text-lg text-accent-ink sm:text-xl">
            <Typing words={profile.roles} />
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
          <div className="mt-8">
            <a href="#contact" className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-[13.5px] font-medium text-ink transition hover:border-accent hover:bg-accent/15">
              <span className="relative flex h-2 w-2" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
              {t('Open to research and internship opportunities')}
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">{t('View projects')} <ArrowRight size={18} /></a>
            <a href={profile.cv} download="Abdullah-Ibne-Nasiruddin-CV.pdf" className="btn-ghost"><Download size={18} /> {t('Download CV')}</a>
          </div>
          <ul className="mt-9 flex gap-2" aria-label={t('Social links')}>
            {socials.map((s) => { const I = socialIcons[s.icon]; return (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink"><I size={18} /></a>
              </li>
            ) })}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-first w-full max-w-[170px] sm:order-none sm:mx-auto sm:max-w-[380px]">
          <TiltPhoto />
          <div className="mt-4 hidden items-center gap-3 font-mono text-[12.5px] text-muted sm:flex" aria-hidden="true">
            <span className="h-px flex-1 bg-line" /> BUET · Dhaka <span className="h-px flex-1 bg-line" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Sections ---------- */
