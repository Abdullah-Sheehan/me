// Contact section and the email form (opens the visitor's mail app). Text: content/profile.json.
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import { profile, socials, sections } from '../content/index.js'
import { t, getLang } from '../i18n.js'
import { Section } from '../components/Section.jsx'
import { socialIcons } from '../components/icons.js'
import { reveal } from '../lib/motion.js'

export function Contact() {
  const [status, setStatus] = useState('')
  // Opens the visitor's email app with a new message to you, using the subject and message they typed.
  const onSubmit = (ev) => {
    ev.preventDefault()
    const f = new FormData(ev.currentTarget)
    const name = String(f.get('name') || '').trim()
    const subject = String(f.get('subject') || '').trim()
    const message = String(f.get('message') || '').trim()
    const body = name ? `${message}\n\n${name}` : message
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus(`${t('Your email app should now open with the message ready to send. If nothing opened, email')} ${profile.email}${getLang() === 'de' ? '' : ' directly'}.`)
  }
  return (
    <Section id="contact" label={sections.contact.label} title={sections.contact.title} className="border-t border-line bg-surface/40">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <motion.div {...reveal}>
          <p className="max-w-md text-[17px] leading-relaxed text-muted">
            {t('Open to research, internships and collaborations, or just a good conversation about engineering.')}
          </p>
          <a href={`mailto:${profile.email}`} className="mt-8 flex items-center gap-3 break-all text-lg font-medium text-ink transition hover:text-accent-ink">
            <Mail size={20} className="shrink-0 text-accent-ink" /> {profile.email}
          </a>
          <p className="mt-4 flex items-center gap-3 text-muted"><MapPin size={20} className="shrink-0 text-accent-ink" /> {profile.location}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {socials.map((s) => { const I = socialIcons[s.icon]; return (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line px-4 text-[15px] text-muted transition hover:border-accent hover:text-accent-ink"><I size={17} />{s.name}</a>
              </li>
            ) })}
          </ul>
        </motion.div>
        <motion.form {...reveal} onSubmit={onSubmit} className="card grid gap-4 p-6 sm:p-8">
          <label className="grid gap-2 text-[15px] font-medium">{t('Your name')}
            <input className="field" id="name" name="name" autoComplete="name" placeholder={t("So I know who's writing")} />
          </label>
          <label className="grid gap-2 text-[15px] font-medium">{t('Subject')}
            <input className="field" id="subject" name="subject" required placeholder={t("What's it about?")} />
          </label>
          <label className="grid gap-2 text-[15px] font-medium">{t('Message')}
            <textarea className="field min-h-[150px] resize-y" id="message" name="message" required placeholder={t('What would you like to talk about?')} />
          </label>
          <button type="submit" className="btn-primary justify-center sm:justify-self-start"><Send size={18} /> {t('Send message')}</button>
          <p className="text-[14px] text-muted" role="status" aria-live="polite">{status}</p>
          <p className="text-[13px] text-muted">{t('Opens your email app with the message addressed to')} {profile.email}.</p>
        </motion.form>
      </div>
    </Section>
  )
}
