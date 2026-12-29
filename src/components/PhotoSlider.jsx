// Endless photo slider used on the case study and travel cards.
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { t } from '../i18n.js'
import { useLoopSlider } from '../lib/hooks.js'

// Auto-sliding photo gallery: next photo every 5s, forever. Pauses on hover, keyboard focus, a hidden tab, or reduced motion.
export function PhotoSlider({ photos }) {
  const n = photos.length
  const { ref, i, step, goTo, onScroll, withClones } = useLoopSlider(n)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const iRef = useRef(0); iRef.current = i
  useEffect(() => {
    if (reduce || paused || n < 2) return
    const tm = setInterval(() => { if (!document.hidden) step(1) }, 5000)
    return () => clearInterval(tm)
  }, [reduce, paused, n])
  const onKey = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) } }
  return (
    <div onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false) }}>
      <div className="relative">
        <div ref={ref} onScroll={onScroll} onKeyDown={onKey} tabIndex={0} role="region" aria-roledescription="carousel" aria-label={t('Photos')}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border border-line [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {withClones(photos).map(({ item: g, k, clone }, x) => (
            <figure key={x} {...(clone ? { 'aria-hidden': true, inert: '' } : { 'aria-roledescription': 'slide', 'aria-label': `${k + 1} ${t('of')} ${n}` })} className="relative w-full min-w-0 shrink-0 snap-start">
              {g.portrait
                ? <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img src={g.src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
                    <img src={g.src} alt={g.alt} loading="lazy" className="relative mx-auto h-full w-auto object-contain" />
                  </div>
                : <img src={g.src} alt={g.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
              {g.caption && <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-12 text-[15px] text-white sm:px-7 sm:pb-5">{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
        {n > 1 && <>
          <button onClick={() => step(-1)} aria-label={t('Previous photo')} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-xl bg-black/50 text-white backdrop-blur transition hover:bg-black/70"><ChevronLeft size={20} /></button>
          <button onClick={() => step(1)} aria-label={t('Next photo')} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-xl bg-black/50 text-white backdrop-blur transition hover:bg-black/70"><ChevronRight size={20} /></button>
        </>}
      </div>
      {n > 1 && <div className="mt-4 flex justify-center gap-2">
        {photos.map((g, k) => (
          <button key={k} onClick={() => goTo(k)} aria-label={`${t('Go to photo')} ${k + 1}`} aria-current={i === k ? 'true' : undefined}
            className="grid h-6 w-6 place-items-center"><span className={`block h-2 rounded-full transition-all ${i === k ? 'w-6 bg-accent' : 'w-2 bg-line'}`} /></button>
        ))}
      </div>}
    </div>
  )
}
