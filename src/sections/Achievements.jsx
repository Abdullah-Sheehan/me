// Achievements: awards, highlights slider, certifications. Text: content/achievements.json.
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, BadgeCheck } from 'lucide-react'
import { achievements, highlights, certifications, sections } from '../content/index.js'
import { t } from '../i18n.js'
import { Section } from '../components/Section.jsx'
import { awardIcons } from '../components/icons.js'
import { useLoopSlider } from '../lib/hooks.js'
import { reveal } from '../lib/motion.js'

export function Achievements() {
  return (
    <Section id="achievements" label={sections.achievements.label} title={sections.achievements.title}>
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((a, i) => { const I = awardIcons[a.icon]; return (
          <motion.div key={a.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="card card-hover relative p-7">
            <div className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent/40 text-accent-ink"><I size={22} /></span>
              {a.year && <span className="font-mono text-[13px] text-muted">{a.year}</span>}
            </div>
            <h3 className="mt-6 text-xl font-semibold leading-snug">{a.title}</h3>
            <p className="mt-2 text-muted">{a.detail}</p>
          </motion.div>
        ) })}
      </div>
      <HighlightSlider />
    </Section>
  )
}

export function Certifications() {
  return (
    <motion.div {...reveal} id="certifications" className="mt-14">
      <p className="label mb-5">{t('Certifications')}</p>
      <div className="grid gap-5 md:grid-cols-2">
        {certifications.filter((c) => !c.minor).map((c) => (
          <div key={c.name} className="card card-hover flex gap-5 p-6 sm:p-7">
            <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-accent/40 bg-accent/10" aria-hidden="true">
              <span className="font-display text-lg font-bold tracking-tight text-accent-ink">{c.short}</span>
              <BadgeCheck size={22} className="absolute -right-2 -top-2 rounded-full bg-bg text-accent" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold leading-snug">{c.name}</h3>
              <p className="mt-1 text-[15px] text-muted">{c.issuer}{c.year && <span className="whitespace-nowrap"> · {c.year}</span>}</p>
              {c.note && <p className="mt-2 text-[15px] text-muted">{c.note}</p>}
              <div className="mt-4">
                {c.verifyUrl ? (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-accent-ink hover:underline">{t('Verify credential')} <ExternalLink size={15} /></a>
                ) : (
                  <span className="inline-flex min-h-[36px] items-center rounded-lg border border-dashed border-accent/40 px-3 font-mono text-[12px] text-muted">{t('Add year and verify link in content/achievements.json')}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {certifications.some((c) => c.minor) && (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.filter((c) => c.minor).map((c) => (
            <li key={c.name} className="card card-hover flex items-center gap-4 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/5 font-display text-[14px] font-bold text-accent-ink" aria-hidden="true">{c.short}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">{c.name}</p>
                <p className="text-[14px] text-muted">{c.issuer}{c.year && ` · ${c.year}`}</p>
              </div>
              {c.verifyUrl
                ? <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.name}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-accent-ink hover:bg-accent/10"><ExternalLink size={16} /></a>
                : <span className="shrink-0 font-mono text-[11.5px] text-muted" title="Add year and verify link in content/achievements.json">link to add</span>}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}

export function HighlightSlider() {
  const n = highlights.slides.length
  const { ref, i, step, goTo, onScroll, withClones } = useLoopSlider(n)
  // Autoplay: next slide every 5s, forever. Pauses on hover, keyboard focus, a hidden tab, or reduced motion.
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const iRef = useRef(0); iRef.current = i
  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => { if (!document.hidden) step(1) }, 5000)
    return () => clearInterval(t)
  }, [reduce, paused])
  const onKey = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) } }
  return (
    <motion.div {...reveal} id="highlights" className="mt-16"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false) }}>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="label mb-2">{sections.highlights.label}</p>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{sections.highlights.title}</h3>
        </div>
        <div className="flex gap-2">
          <button onClick={() => step(-1)} aria-label={t('Previous highlight')} className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition hover:border-accent hover:text-ink"><ChevronLeft size={20} /></button>
          <button onClick={() => step(1)} aria-label={t('Next highlight')} className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition hover:border-accent hover:text-ink"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={ref} onScroll={onScroll} onKeyDown={onKey} tabIndex={0} role="region" aria-roledescription="carousel" aria-label={t('Competition highlights')}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {withClones(highlights.slides).map(({ item: h, k, clone }, x) => (
          <article key={x} {...(clone ? { 'aria-hidden': true, inert: '' } : { 'aria-roledescription': 'slide', 'aria-label': `${k + 1} of ${n}` })} className="w-full min-w-0 shrink-0 snap-start">
            <div className={`card grid overflow-hidden ${h.portrait ? 'md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]' : 'md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]'}`}>
              {h.portrait
                ? <img src={h.image} alt={h.alt || `${h.event}: ${h.title}`} loading="lazy" style={{ objectPosition: h.focus || '50% 40%' }}
                    className="aspect-[4/5] w-full object-cover md:aspect-auto md:h-[440px]" />
                : <img src={h.image} alt={h.alt || `${h.event}: ${h.title}`} loading="lazy" style={{ aspectRatio: h.ratio || '16/10', objectPosition: h.focus || '50% 50%' }} className="h-full w-full self-center object-cover" />}
              <div className="flex flex-col p-7 sm:p-9">
                <p className="label">{h.event}{h.year && ` · ${h.year}`}</p>
                <h4 className="mt-3 font-display text-2xl font-semibold leading-tight">{h.title}</h4>
                <p className="mt-3 text-muted">{h.caption}</p>
                <div className="mt-auto pt-6">
                  {h.link?.url ? (
                    <a href={h.link.url} {...(h.link.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="btn-ghost">
                      {h.link.label || t('Read more')} {h.link.url.startsWith('http') ? <ExternalLink size={16} /> : <ArrowRight size={16} />}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-2">
        {highlights.slides.map((h, k) => (
          <button key={k} onClick={() => goTo(k)} aria-label={`Go to highlight ${k + 1}`} aria-current={i === k ? 'true' : undefined}
            className="grid h-6 w-6 place-items-center"><span className={`block h-2 rounded-full transition-all ${i === k ? 'w-6 bg-accent' : 'w-2 bg-line'}`} /></button>
        ))}
      </div>
    </motion.div>
  )
}
