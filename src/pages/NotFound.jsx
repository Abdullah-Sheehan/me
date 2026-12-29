// Shown for an unknown address (404).
import { Home } from 'lucide-react'
import { t } from '../i18n.js'

export function NotFound() {
  return (
    <div className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 pt-24">
      <div className="ember-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative text-center">
        <p className="grad-text font-display text-[96px] font-bold leading-none sm:text-[140px]">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t("This page doesn't exist.")}</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">{t('The link may be old or mistyped. Everything else is one click away.')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#top" className="btn-primary"><Home size={18} /> {t('Back home')}</a>
          <a href="#projects" className="btn-ghost">{t('See projects')}</a>
        </div>
      </div>
    </div>
  )
}
