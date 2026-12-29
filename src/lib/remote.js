// Live content: what you save in the admin dashboard is stored in Firestore (document site/content).
// The site fetches it on load with Firestore's plain web API (no Firebase library, so the page stays light).
// If Firebase isn't set up or can't be reached, the site uses the text in src/content/*.json.
import { firebaseConfig } from '../firebase-config.js'

const host = import.meta.env.VITE_FIREBASE_EMULATOR ? 'http://127.0.0.1:8080' : 'https://firestore.googleapis.com' // emulator: local testing only
const base = () => `${host}/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`

async function getDoc(path) {
  const r = await fetch(`${base()}/${path}?key=${firebaseConfig.apiKey}`)
  if (!r.ok) return null
  return (await r.json()).fields || null
}

// Photos uploaded in the dashboard are written in the content as "fs:<id>" and live in Firestore (images/<id>).
function collectImageIds(v, out = new Set()) {
  if (typeof v === 'string') { if (v.startsWith('fs:')) out.add(v.slice(3)) }
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => collectImageIds(x, out))
  return out
}
function swapImages(v, urls) {
  if (typeof v === 'string') return v.startsWith('fs:') ? urls[v.slice(3)] || '' : v
  if (Array.isArray(v)) return v.map((x) => swapImages(x, urls))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swapImages(x, urls)]))
  return v
}
async function imageUrl(id) {
  const f = await getDoc(`images/${encodeURIComponent(id)}`)
  if (!f?.data?.stringValue) return ''
  const bytes = Uint8Array.from(atob(f.data.stringValue), (c) => c.charCodeAt(0))
  return URL.createObjectURL(new Blob([bytes], { type: f.type?.stringValue || 'image/jpeg' }))
}

// Resolves to { profile: {...}, about: {...}, ... } (one entry per content file), or null.
export async function loadRemoteContent() {
  if (!firebaseConfig?.projectId) return null
  try {
    const f = await getDoc('site/content')
    if (!f?.json?.stringValue) return null
    const data = JSON.parse(f.json.stringValue)
    const ids = [...collectImageIds(data)]
    const urls = Object.fromEntries(await Promise.all(ids.map(async (id) => [id, await imageUrl(id).catch(() => '')])))
    return swapImages(data, urls)
  } catch {
    return null
  }
}
