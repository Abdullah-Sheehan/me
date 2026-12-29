// Footer at the bottom of every page.
import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { t } from '../i18n.js'

export function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <footer className="border-t border-line py-10">
      <div className="wrap flex flex-col items-center justify-between gap-4 text-[14px] text-muted sm:flex-row">
        <p>© 2026 Abdullah Ibne Nasiruddin</p>
      </div>
      <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label={t('Back to top')}
        className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-xl border border-line bg-surface/90 text-ink backdrop-blur transition duration-300 hover:border-accent hover:text-accent-ink ${show ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}>
        <ArrowUp size={20} />
      </a>
    </footer>
  )
}
