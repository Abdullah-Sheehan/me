// Side menu (drawer on phones), language and theme switches. Items: content/menu.json.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, GraduationCap, MapPin, Menu, Moon, Sun, X, Cog } from 'lucide-react'
import { profile, nav } from '../content/index.js'
import { t } from '../i18n.js'
import { Logo } from './Logo.jsx'
import { navIcons } from './icons.js'
import { useTheme, useActiveSection } from '../lib/hooks.js'

export const ids = nav.map((n) => n.id)

export function LangSwitch({ lang, onLang }) {
  return (
    <div role="group" aria-label={t('Language')} className="flex rounded-xl border border-line p-1">
      {[['en', 'EN', 'English'], ['de', 'DE', 'Deutsch']].map(([id, short, name]) => (
        <button key={id} onClick={() => onLang(id)} aria-pressed={lang === id} title={name} lang={id}
          className={`h-9 min-w-[44px] flex-1 rounded-lg px-3 font-mono text-[13px] font-semibold transition ${lang === id ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'}`}>
          {short}
        </button>
      ))}
    </div>
  )
}

export function ThemeButton({ theme, toggle }) {
  return (
    <button onClick={toggle} aria-label={t(`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`)}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line text-muted transition hover:border-accent hover:text-ink">
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

// The menu itself: profile card, section links, language and theme. Used by the desktop sidebar and the phone drawer.
export function MenuBody({ active, label, onPick, lang, onLang, theme, toggle }) {
  return (
    <div className="flex h-full flex-col">
      <a href="#top" onClick={onPick} className="group block px-6 pt-8 pb-6 text-center">
        <span className="relative mx-auto block h-24 w-24">
          <img src={profile.avatar} alt="" width="96" height="96" className="h-24 w-24 rounded-full border-2 border-accent/60 object-cover transition group-hover:border-accent" />
          <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-surface bg-accent" aria-hidden="true" />
        </span>
        <span className="mt-4 block font-display text-[19px] font-semibold leading-tight tracking-tight">{profile.name}</span>
        <span className="mt-1 block font-mono text-[12px] text-accent-ink">{t('Mechanical Engineering @ BUET')}</span>
      </a>
      <ul className="mx-5 space-y-2 border-y border-line py-4 text-[13.5px] text-muted">
        <li className="flex items-start gap-2.5"><Cog size={15} className="mt-0.5 shrink-0 text-accent-ink" />{t('Mechanical Division Lead, Team Interplanetar')}</li>
        <li className="flex items-start gap-2.5"><GraduationCap size={15} className="mt-0.5 shrink-0 text-accent-ink" />{t('B.Sc. Mechanical Engineering')}</li>
        <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 shrink-0 text-accent-ink" />{profile.location}</li>
      </ul>
      <nav aria-label={label} className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-0.5">
          {nav.map((n) => { const I = navIcons[n.icon] || ArrowRight; const on = active === n.id; return (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={onPick} aria-current={on ? 'true' : undefined}
                className={`relative flex min-h-[42px] items-center gap-3 rounded-lg px-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${on ? 'bg-accent/10 text-accent-ink' : 'text-muted hover:bg-accent/5 hover:text-ink'}`}>
                {on && <motion.span layoutId={`bar-${label}`} className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-accent" />}
                <I size={17} className="shrink-0" />{n.label}
              </a>
            </li>
          ) })}
        </ul>
      </nav>
      <div className="flex items-center gap-2 border-t border-line p-4">
        <LangSwitch lang={lang} onLang={onLang} />
        <ThemeButton theme={theme} toggle={toggle} />
      </div>
    </div>
  )
}

export function Nav({ page, lang, onLang }) {
  const [theme, toggle] = useTheme()
  const active = useActiveSection(ids, page)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])
  const common = { active, lang, onLang, theme, toggle }
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[272px] border-r border-line bg-surface/70 backdrop-blur-xl lg:block">
        <MenuBody {...common} label="Primary" />
      </aside>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl lg:hidden">
        <div className="flex h-16 items-center justify-between gap-3 px-5 sm:px-8">
          <a href="#top" aria-label="Sh33han, home" className="flex items-center text-ink">
            <Logo className="h-[22px] w-auto" />
          </a>
          <div className="flex items-center gap-2">
            <ThemeButton theme={theme} toggle={toggle} />
            <button onClick={() => setOpen(true)} aria-label={t('Menu')} aria-expanded={open} aria-controls="drawer"
              className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted"><Menu size={18} /></button>
          </div>
        </div>
      </header>
      <motion.div className="fixed left-0 right-0 top-0 z-[55] h-[2px] origin-left bg-accent lg:left-[272px]" style={{ scaleX: progress }} aria-hidden="true" />
      <AnimatePresence>
        {open && (
          <motion.div key="drawer" className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-black/60" aria-label={t('Close menu')} tabIndex={-1} onClick={() => setOpen(false)} />
            <motion.aside id="drawer" role="dialog" aria-modal="true" aria-label={t('Menu')}
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween', duration: 0.25 }}
              className="absolute inset-y-0 left-0 w-[min(300px,86vw)] border-r border-line bg-surface shadow-2xl">
              <button onClick={() => setOpen(false)} aria-label={t('Close menu')} autoFocus
                className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-xl text-muted hover:text-ink"><X size={18} /></button>
              <MenuBody {...common} label="Mobile" onPick={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ---------- Hero ---------- */
