// ME 366 case study page (#case-me366). Text: content/caseStudy.json.
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Code, Download, ExternalLink, Play, FileText, Image as ImageIcon, Users } from 'lucide-react'
import { caseStudy, sections } from '../content/index.js'
import { t } from '../i18n.js'
import { NetworkArt, NODES } from '../components/Art.jsx'
import { PhotoSlider } from '../components/PhotoSlider.jsx'
import { reveal } from '../lib/motion.js'

export function Todo({ children }) {
  return <p className="rounded-xl border border-dashed border-accent/50 bg-accent/5 px-4 py-3 text-[15px] text-muted"><span className="mr-2 font-mono text-[12px] text-accent-ink">{t('To fill')}</span>{children}</p>
}

export function Body({ items = [] }) {
  return items.map((b, k) => (typeof b === 'string'
    ? <p key={k} className="text-[17px] leading-relaxed text-muted">{b}</p>
    : <Todo key={k}>{b.todo}</Todo>))
}

export const mediaSections = [{ id: 'videos', title: 'Videos' }, { id: 'documents', title: 'Report and poster' }, { id: 'team', title: 'Team' }, { id: 'photos', title: 'Photos' }]

export function MediaHead({ icon: I, title }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent-ink"><I size={20} /></span>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t(title)}</h2>
    </div>
  )
}

// Click-to-play YouTube embed (privacy-enhanced, nothing loads from YouTube until played).
export function Video({ v }) {
  const [play, setPlay] = useState(false)
  const [thumb, setThumb] = useState(true)
  if (!v.id) return (
    <div className="card grid aspect-video place-items-center border-dashed p-6 text-center">
      <div><Play size={28} className="mx-auto text-accent-ink" /><p className="mt-3 font-medium">{v.title}</p><p className="mt-1 font-mono text-[12.5px] text-muted">{t('Coming soon. Add the YouTube id in content/caseStudy.json.')}</p></div>
    </div>
  )
  const watch = `https://www.youtube.com/watch?v=${v.id}`
  return (
    <figure>
      <div className="card relative aspect-video overflow-hidden">
        {play ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={v.title}
            loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : (
          <button onClick={() => setPlay(true)} className="group absolute inset-0 grid place-items-center" aria-label={`${t('Play')} ${v.title}`}>
            {thumb && <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" onError={() => setThumb(false)} className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100" />}
            <span className="ember-glow absolute inset-0" aria-hidden="true" />
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-accent text-on-accent shadow-lg transition group-hover:scale-110"><Play size={28} className="ml-1" fill="currentColor" /></span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium">{v.title}</span>
        <a href={watch} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[13px] text-accent-ink hover:underline">{t('Watch on YouTube')} <ExternalLink size={14} /></a>
      </figcaption>
    </figure>
  )
}

export function CaseStudyPage() {
  const c = caseStudy
  return (
    <div className="wrap pt-28 pb-16 sm:pt-36 lg:pt-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <a href="#projects" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] text-muted hover:text-accent-ink"><ArrowRight size={16} className="rotate-180" /> {sections.projectsPage.back}</a>
        <p className="label mt-6 mb-3">{t('Case study')} · {c.course}</p>
        <h1 className="max-w-4xl text-[34px] font-bold leading-[1.08] tracking-tight sm:text-5xl">{c.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{c.summary}</p>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {c.meta.map((m) => (
            <div key={m.k} className="bg-bg p-5">
              <dt className="font-mono text-[12.5px] text-muted">{m.k}</dt>
              <dd className={`mt-1 font-medium ${m.v ? '' : 'text-muted'}`}>{m.v || <span className="font-mono text-[13px] text-accent-ink">{m.todo}</span>}</dd>
            </div>
          ))}
        </dl>
        {c.repo && <a href={c.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8"><Code size={18} /> {t('View code on GitHub')} <ExternalLink size={16} /></a>}
        {c.cover?.src && <img src={c.cover.src} alt={c.cover.alt} className="mt-10 aspect-[16/9] w-full rounded-2xl border border-line object-cover" />}
      </motion.div>

      <nav aria-label={t('Case study sections')} className="mt-12 flex flex-wrap gap-2">
        {[...c.sections, ...mediaSections].map((sec) => (
          <button key={sec.id} onClick={() => document.getElementById(`cs-${sec.id}`)?.scrollIntoView({ behavior: 'smooth' })}
            className="min-h-[40px] rounded-full border border-line px-4 text-[14px] text-muted transition hover:border-accent hover:text-ink">{t(sec.title)}</button>
        ))}
      </nav>

      {c.sections.map((sec) => (
        <section key={sec.id} id={`cs-${sec.id}`} className="border-t border-line py-14 first-of-type:mt-10">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-12">
            <motion.h2 {...reveal} className="text-2xl font-semibold tracking-tight sm:text-3xl">{sec.title}</motion.h2>
            <motion.div {...reveal} className="space-y-4">
              {sec.list && (
                <ul className="space-y-3">
                  {sec.list.map((l) => <li key={l} className="flex gap-3 text-[17px] leading-relaxed"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />{l}</li>)}
                </ul>
              )}
              <Body items={sec.body} />
              {sec.diagram && (
                <div className="grid gap-5 pt-2 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                  <div className="card relative self-start bg-bg p-5 pb-10 text-ink/80"><div className="aspect-[16/10]"><NetworkArt /></div></div>
                  <ul className="grid content-start gap-3">
                    {NODES.map((nd) => (
                      <li key={nd.name} className="card p-4">
                        <p className="font-mono text-[12.5px] text-accent-ink">{nd.name}{nd.planned && <span className="text-muted"> ({t('planned')})</span>}</p>
                        <p className="mt-1 text-[15px] text-muted">{t(nd.task).charAt(0).toUpperCase() + t(nd.task).slice(1)}.</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {sec.image && <img src={sec.image.src} alt={sec.image.alt} loading="lazy" className="mt-2 aspect-[16/10] w-full rounded-2xl border border-line object-cover" />}
            </motion.div>
          </div>
        </section>
      ))}

      <section id="cs-videos" className="border-t border-line py-14">
        <MediaHead icon={Play} title="Videos" />
        <div className={`grid gap-5 ${c.videos.length > 1 ? 'md:grid-cols-2' : 'max-w-4xl'}`}>
          {c.videos.map((v, k) => <Video key={k} v={v} />)}
        </div>
      </section>

      <section id="cs-documents" className="border-t border-line py-14">
        <MediaHead icon={FileText} title="Report and poster" />
        <div className="grid gap-5">
          <div className="card flex flex-col p-7 sm:p-9 lg:order-2">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent-ink"><FileText size={22} /></span>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight">{c.report.title}</h3>
            <p className="mt-2 text-muted">{t('The full write-up of the project: design, method and results.')}</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              {c.report.url && !c.report.pdf && (
                <a href={c.report.url} target="_blank" rel="noopener noreferrer" className="btn-primary"><FileText size={18} /> {t('Read report')} <ExternalLink size={16} /></a>
              )}
              {c.report.pdf ? (<>
                <a href={c.report.pdf} target="_blank" rel="noopener" className="btn-primary">{t('View report')} <ExternalLink size={16} /></a>
                <a href={c.report.pdf} download className="btn-ghost"><Download size={18} /> {t('Download PDF')}</a>
              </>) : !c.report.url && <Todo>{t('Add the report PDF to public/docs/ and set report.pdf in content/caseStudy.json.')}</Todo>}
            </div>
          </div>
          <div className="card overflow-hidden">
            <a href={c.poster.pdf || c.poster.image} target="_blank" rel="noopener" className="group block overflow-hidden bg-bg p-3 sm:p-5" aria-label={t('Open the poster full size')}>
              <img src={c.poster.image} alt={c.poster.title} loading="lazy" width="2400" height="1600" className="h-auto w-full rounded-lg border border-line transition duration-300 group-hover:scale-[1.01]" />
            </a>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-5">
              <h3 className="text-lg font-semibold">{c.poster.title}</h3>
              <a href={c.poster.pdf || c.poster.image} target="_blank" rel="noopener" className="btn-ghost">{t('Open full size')} <ExternalLink size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="cs-team" className="border-t border-line py-14">
        <MediaHead icon={Users} title="The team" />
        <figure>
          <img src={c.team.src} alt={c.team.alt} loading="lazy" width="1800" height="1350" className="h-auto w-full max-w-4xl rounded-2xl border border-line" />
          {c.team.caption ? <figcaption className="mt-3 text-muted">{c.team.caption}</figcaption> : <div className="mt-4"><Todo>{t('Add a team photo (public/images) and a caption with names in content/caseStudy.json.')}</Todo></div>}
        </figure>
      </section>

      {c.gallery.length > 0 && <section id="cs-photos" className="border-t border-line py-14">
        <MediaHead icon={ImageIcon} title="Photos" />
        <PhotoSlider photos={c.gallery} />
      </section>}
      <div className="flex flex-wrap gap-3 border-t border-line pt-10">
        <a href="#projects" className="btn-ghost"><ArrowRight size={18} className="rotate-180" /> {t('Back to projects')}</a>
        {c.repo && <a href={c.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Code size={18} /> {t('View code on GitHub')} <ExternalLink size={16} /></a>}
        <a href="#contact" className="btn-primary">{t('Ask me about it')} <ArrowRight size={18} /></a>
      </div>
    </div>
  )
}

/* ---------- Full skills page ---------- */
