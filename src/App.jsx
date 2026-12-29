import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { applyLang } from './content/index.js'
import { t, getLang, setLang } from './i18n.js'
import { Backdrop } from './components/Backdrop.jsx'
import { Footer } from './components/Footer.jsx'
import { Nav } from './components/Nav.jsx'
import { useAutoReveal, useSpotlight, usePage } from './lib/hooks.js'
import { pageIn } from './lib/motion.js'
import { CaseStudyPage } from './pages/CaseStudyPage.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { OffClockPage } from './pages/OffClockPage.jsx'
import { ProjectsPage } from './pages/ProjectsPage.jsx'
import { SkillsPage } from './pages/SkillsPage.jsx'
import { HomePage } from './pages/HomePage.jsx'

// The whole site: background, menu, the current page and the footer.
// Pages are chosen by the address hash (see route() in lib/hooks.js).
export default function App() {
  useSpotlight()
  const page = usePage()
  useAutoReveal(page)
  const [lang, setLangState] = useState(getLang)
  // Switching language swaps the content and re-renders the whole page in place.
  const onLang = (l) => {
    if (l === lang) return
    const r = document.documentElement
    r.classList.remove('lang-anim'); void r.offsetWidth; r.classList.add('lang-anim')
    setTimeout(() => r.classList.remove('lang-anim'), 500)
    setLang(l); applyLang(l); setLangState(l)
  }
  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">{t('Skip to content')}</a>
      <Nav page={page} lang={lang} onLang={onLang} />
      <div className="lg:pl-[272px]">
      <motion.main key={page} {...pageIn}>
        {page === 'home' && <HomePage />}
        {page === 'projects' && <ProjectsPage />}
        {page === 'skills' && <SkillsPage />}
        {page === 'case' && <CaseStudyPage />}
        {page === 'life' && <OffClockPage />}
        {page === '404' && <NotFound />}
      </motion.main>
      <Footer />
      </div>
    </MotionConfig>
  )
}
