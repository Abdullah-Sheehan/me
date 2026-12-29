// Shared behaviour: scroll reveal, theme, menu highlight, endless sliders, page routing.
import { useEffect, useRef, useState } from 'react'
import { nav, caseStudy } from '../content/index.js'

// Fades in every block of the page as it scrolls into view, including ones without their own animation.
export const RV_SEL = 'main .card, main .tag, main figure, main h3, main h4, main li, main p, main img, main blockquote, main form, main iframe, main .btn, main .btn-ghost, footer > *'

export function useAutoReveal(dep) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const vh = window.innerHeight
    const io = new IntersectionObserver((entries) => {
      let n = 0
      entries.forEach((en) => {
        if (!en.isIntersecting) return
        const el = en.target; io.unobserve(el)
        el.style.transitionDelay = `${Math.min(n++, 6) * 60}ms`
        requestAnimationFrame(() => el.classList.add('rv-in'))
        setTimeout(() => { el.classList.remove('rv', 'rv-in'); el.style.transitionDelay = '' }, 1300)
      })
    }, { rootMargin: '0px 0px -40px 0px' })
    const t = setTimeout(() => {
      document.querySelectorAll(RV_SEL).forEach((el) => {
        if (el.closest('.rv') || el.closest('[aria-roledescription=carousel]')) return
        const r = el.getBoundingClientRect()
        if (r.top < vh && r.bottom > 0) return // already on screen: leave it
        el.classList.add('rv'); io.observe(el)
      })
    }, 80)
    return () => { clearTimeout(t); io.disconnect(); document.querySelectorAll('.rv').forEach((el) => el.classList.remove('rv', 'rv-in')) }
  }, [dep])
}

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light')
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])
  const toggle = () => {
    const r = document.documentElement
    r.classList.add('theme-anim'); clearTimeout(toggle.t)
    toggle.t = setTimeout(() => r.classList.remove('theme-anim'), 550)
    setTheme((x) => (x === 'dark' ? 'light' : 'dark'))
  }
  return [theme, toggle]
}

export function useActiveSection(ids, page) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids, page])
  return { life: 'off-the-clock', case: 'projects', skills: 'skills', projects: 'projects', '404': '' }[page] ?? active
}

// Endless slider: a copy of the last slide sits before the first and a copy of the first after the last.
// When the scroll lands on a copy it jumps, without animation, to the real slide, so it never rewinds.
export function useLoopSlider(n) {
  const ref = useRef(null)
  const loop = n > 1
  const [pos, setPos] = useState(loop ? 1 : 0)
  const tm = useRef(null)
  const at = () => { const el = ref.current; return el ? Math.round(el.scrollLeft / el.clientWidth) : 0 }
  const toPos = (p, smooth = true) => {
    const el = ref.current; if (!el || !el.children[p]) return
    el.scrollTo({ left: el.children[p].offsetLeft - el.offsetLeft, behavior: smooth ? 'smooth' : 'instant' })
  }
  const settle = () => { if (!loop) return; const q = at(); if (q <= 0) toPos(n, false); else if (q >= n + 1) toPos(1, false) }
  useEffect(() => {
    if (!loop) return
    const el = ref.current; if (el) el.scrollLeft = el.children[1].offsetLeft - el.offsetLeft
    const onResize = () => toPos(Math.max(1, Math.min(n, at())), false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [loop, n])
  const onScroll = () => { setPos(at()); clearTimeout(tm.current); tm.current = setTimeout(settle, 140) }
  const step = (d) => {
    let p = at()
    if (loop && p >= n + 1) { toPos(1, false); p = 1 }
    if (loop && p <= 0) { toPos(n, false); p = n }
    toPos(loop ? p + d : (p + d + n) % n)
  }
  const goTo = (k) => toPos(loop ? k + 1 : k)
  const i = loop ? (((pos - 1) % n) + n) % n : pos
  const withClones = (items) => loop
    ? [{ item: items[n - 1], k: n - 1, clone: true }, ...items.map((item, k) => ({ item, k })), { item: items[0], k: 0, clone: true }]
    : items.map((item, k) => ({ item, k }))
  return { ref, i, step, goTo, onScroll, withClones }
}

export function useSpotlight() {
  useEffect(() => {
    const on = (e) => {
      const c = e.target.closest?.('.card')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--x', `${e.clientX - r.left}px`)
      c.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', on, { passive: true })
    return () => document.removeEventListener('pointermove', on)
  }, [])
}

// Two views on one static page: the portfolio, and #off-the-clock as its own page.
export const LIFE = 'off-the-clock'

export const HOME_IDS = new Set(['', 'top', 'research', 'highlights', ...nav.map((n) => n.id).filter((id) => id !== LIFE)])

export function route() {
  const h = window.location.hash.slice(1)
  if (h === LIFE) return 'life'
  if (h === caseStudy.id) return 'case'
  if (h === 'skills-all') return 'skills'
  if (h === 'projects-all') return 'projects'
  return HOME_IDS.has(h) ? 'home' : '404'
}

export function usePage() {
  const [page, setPage] = useState(route)
  const cur = useRef(page)
  useEffect(() => {
    const on = () => {
      const next = route()
      const changed = next !== cur.current
      cur.current = next
      setPage(next)
      const id = window.location.hash.slice(1)
      // Within the home page the browser scrolls to the anchor itself; after switching pages, jump there.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const el = next === 'home' && id && document.getElementById(id)
        if (el && changed) el.scrollIntoView({ behavior: 'instant' })
        else if (!el && (next !== 'home' || id === 'top' || !id)) window.scrollTo({ top: 0, behavior: changed ? 'instant' : 'smooth' })
      }))
    }
    window.addEventListener('hashchange', on)
    // Opening a link like …#education directly: jump there once the page has rendered.
    const id = window.location.hash.slice(1)
    if (id && route() === 'home' && id !== 'top') setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }), 60)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return page
}
