// Off the clock page (#off-the-clock). Text: content/offClock.json.
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Heart, MapPin, Plane, Quote, Shuffle, Smile, ChevronRight, ExternalLink } from 'lucide-react'
import { offClock, sections } from '../content/index.js'
import { t } from '../i18n.js'
import { PhotoSlider } from '../components/PhotoSlider.jsx'
import { favIcons } from '../components/icons.js'
import { reveal } from '../lib/motion.js'

export const tabs = [
  { id: 'travels', label: 'Travels', icon: Plane },
  { id: 'hobbies', label: 'Hobbies', icon: Smile },
  { id: 'lines', label: 'Random lines', icon: Quote },
  { id: 'favourites', label: 'Favourites', icon: Heart },
]

export function RandomLine() {
  const lines = offClock.lines
  const [i, setI] = useState(0)
  const next = () => setI((c) => (c + 1 + Math.floor(Math.random() * (lines.length - 1))) % lines.length)
  const l = lines[i]
  const quote = (
    <div className="card flex min-h-[220px] flex-col justify-between p-7 sm:p-10">
      <Quote size={28} className="text-accent-ink" aria-hidden="true" />
      <motion.blockquote key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="my-6" aria-live="polite">
        <p className="font-display text-2xl font-medium leading-snug sm:text-[32px]">“{l.text}”</p>
        {l.by && <footer className="mt-4 font-mono text-[13px] text-accent-ink">— {l.by}</footer>}
      </motion.blockquote>
      {lines.length > 1 && <button onClick={next} className="btn-ghost self-start"><Shuffle size={18} /> {t('Another one')}</button>}
    </div>
  )
  if (lines.length < 2) return <div className="max-w-3xl">{quote}</div>
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      {quote}
      <ul className="grid content-start gap-2">
        {lines.map((x, j) => (
          <li key={x.text}>
            <button onClick={() => setI(j)} className={`w-full rounded-xl border px-4 py-3 text-left text-[15px] transition ${i === j ? 'border-accent bg-accent/10 text-ink' : 'border-line text-muted hover:border-accent/60 hover:text-ink'}`}>{x.text}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function OffBlock({ id, icon: I, title, children }) {
  return (
    <section id={id} className="border-t border-line py-16 sm:py-20">
      <motion.div {...reveal} className="mb-8 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent-ink"><I size={20} /></span>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      </motion.div>
      <motion.div {...reveal}>{children}</motion.div>
    </section>
  )
}

// A trip: a small card (place, title, dates). Tapping it opens the photos and highlights.
export function TravelStory({ st }) {
  const [open, setOpen] = useState(false)
  return (
    <article id={`story-${st.id}`} className={`card overflow-hidden ${open ? 'border-accent/50' : 'card-hover'}`}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={`story-body-${st.id}`}
        className="flex w-full items-center gap-4 p-5 text-left sm:p-6">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-ink"><MapPin size={20} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold leading-snug">{st.title}</span>
          <span className="mt-0.5 block font-mono text-[12.5px] text-muted">{st.place}{st.when && ` · ${st.when}`}</span>
        </span>
        <ChevronRight size={20} className={`shrink-0 text-muted transition-transform duration-300 ${open ? '-rotate-90' : 'rotate-90'}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={`story-body-${st.id}`} key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="border-t border-line p-5 sm:p-6">
              {st.photos?.length > 0
                ? <div className="mb-6"><PhotoSlider photos={st.photos} /></div>
                : Array.isArray(st.photos) && <p className="mb-5 rounded-xl border border-dashed border-accent/40 px-4 py-3 font-mono text-[12.5px] text-muted">{t('Photos coming soon.')}</p>}
              <ul className="grid gap-3 sm:grid-cols-2">
                {st.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[17px] leading-relaxed"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />{h}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

export function OffClockPage() {
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <div className="wrap pt-28 pb-12 sm:pt-36 lg:pt-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="pb-14">
        <a href="#top" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] text-muted hover:text-accent-ink"><ArrowRight size={16} className="rotate-180" /> {t('Back to the portfolio')}</a>
        <p className="label mt-6 mb-3">{sections.offClockPage.label}</p>
        <h1 className="text-[40px] font-bold leading-[1.05] tracking-tight sm:text-6xl">{sections.offClockPage.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{sections.offClockPage.intro}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((tb) => { const I = tb.icon; return (
            <button key={tb.id} onClick={() => jump(`off-${tb.id}`)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line px-4 text-[15px] font-medium text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-ink">
              <I size={17} />{sections.offClockPage[tb.id]}
            </button>
          ) })}
        </div>
      </motion.div>
      <OffBlock id="off-travels" icon={Plane} title={sections.offClockPage.travels}>
        <div className="grid gap-5">
          {offClock.stories.map((st) => <TravelStory key={st.id} st={st} />)}
        </div>
      </OffBlock>
      <OffBlock id="off-hobbies" icon={Smile} title={sections.offClockPage.hobbies}>
        <div className="grid gap-4 sm:grid-cols-3">
          {offClock.hobbies.map((h) => (
            <div key={h.name} className="card card-hover flex items-start gap-4 p-6">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <div><h3 className="text-lg font-semibold">{h.name}</h3>{h.note && <p className="mt-1 text-muted">{h.note}</p>}</div>
            </div>
          ))}
        </div>
      </OffBlock>
      <OffBlock id="off-lines" icon={Quote} title={sections.offClockPage.lines}><RandomLine /></OffBlock>
      <OffBlock id="off-favourites" icon={Heart} title={sections.offClockPage.favourites}>
        <div className="space-y-10">
          {offClock.favourites.map((f) => { const I = favIcons[f.icon] || Heart; return (
            <div key={f.kind}>
              <p className="label mb-4 flex items-center gap-2"><I size={15} aria-hidden="true" />{f.kind}</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {f.items.map((it) => (
                  <div key={it.title} className="card card-hover flex flex-col p-6">
                    <p className="font-display text-lg font-semibold leading-snug">{it.title}</p>
                    {it.by && <p className="mt-1 text-[15px] text-muted">{it.by}</p>}
                    <a href={it.url} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5 self-start">
                      {t(it.cta)} <ExternalLink size={16} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ) })}
        </div>
      </OffBlock>
    </div>
  )
}
