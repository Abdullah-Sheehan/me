// English is the source language. German interface words come from src/content/ui.json.
import uiFile from './content/ui.json'
let { ui } = uiFile
export const setUi = (u) => { ui = u }

export const LANGS = ['en', 'de']
let lang = 'en'
try { const s = localStorage.getItem('lang'); if (LANGS.includes(s)) lang = s } catch {}

export const getLang = () => lang
export function setLang(l) {
  lang = LANGS.includes(l) ? l : 'en'
  try { localStorage.setItem('lang', lang) } catch {}
  document.documentElement.setAttribute('lang', lang)
}
// Translate a fixed interface string. Missing German falls back to English.
export const t = (s) => (lang === 'de' && ui[s]) || s
