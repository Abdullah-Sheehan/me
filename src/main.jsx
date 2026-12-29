import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { getLang, setLang } from './i18n.js'
import './index.css'

import { setRemoteContent } from './content/index.js'
import { loadRemoteContent } from './lib/remote.js'

setLang(getLang())
const root = ReactDOM.createRoot(document.getElementById('root'))
let shown = false
const show = () => { if (!shown) { shown = true; root.render(<App />) } }

// Fetch what was saved in the admin dashboard. Wait for it briefly (the loading screen covers this),
// then show the page; if it arrives later, the page refreshes its text in place.
loadRemoteContent().then((files) => {
  if (!files) return show()
  setRemoteContent(files)
  if (shown) root.render(<App key="live" />)
  else show()
})
setTimeout(show, 1500)

// Hide the loading screen once the page has loaded, after a short minimum so the rabbit gets a moment.
const hideLoader = () => {
  const el = document.getElementById('loader'); if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const wait = Math.max(0, (reduce ? 300 : 1200) - (Date.now() - (window.__loaderStart || Date.now())))
  setTimeout(() => { el.classList.add('done'); setTimeout(() => el.remove(), 500) }, wait)
}
if (document.readyState === 'complete') hideLoader()
else window.addEventListener('load', hideLoader, { once: true })
setTimeout(hideLoader, 4000) // never keep it up longer than this
