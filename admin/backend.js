// Where the dashboard loads and saves content.
// firebaseBackend: Firestore (site/content + images/<id>), used on the live site. Changes show on the site at once.
// localBackend: the JSON files on your computer, only while `npm run dev` runs (no login, nothing online).
import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator, onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, getDocs, collection, deleteDoc, serverTimestamp } from 'firebase/firestore/lite'
import { firebaseConfig } from '../src/firebase-config.js'

const bundled = import.meta.glob('../src/content/*.json', { eager: true, import: 'default' })
export const bundledFiles = () => Object.fromEntries(Object.entries(bundled).map(([p, v]) => [p.split('/').pop().replace('.json', ''), structuredClone(v)]))

function findImageIds(v, out = new Set()) {
  if (typeof v === 'string') { if (v.startsWith('fs:')) out.add(v.slice(3)) }
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => findImageIds(x, out))
  return out
}

let fb = null
function firebase() {
  if (!fb && firebaseConfig?.projectId) {
    const app = initializeApp(firebaseConfig)
    fb = { auth: getAuth(app), db: getFirestore(app) }
    // Only for testing on your computer with the Firebase emulators (VITE_FIREBASE_EMULATOR=1 npm run dev).
    if (import.meta.env.VITE_FIREBASE_EMULATOR) {
      connectAuthEmulator(fb.auth, 'http://127.0.0.1:9099', { disableWarnings: true })
      connectFirestoreEmulator(fb.db, '127.0.0.1', 8080)
    }
  }
  return fb
}

export const firebaseReady = () => Boolean(firebaseConfig?.projectId)

export const firebaseBackend = {
  kind: 'firebase',
  onUser: (cb) => onAuthStateChanged(firebase().auth, cb),
  signIn: (email, password) => signInWithEmailAndPassword(firebase().auth, email, password),
  signOut: () => signOut(firebase().auth),
  resetPassword: (email) => sendPasswordResetEmail(firebase().auth, email),
  // The saved content, or the site's built-in files the first time (nothing saved yet).
  async load() {
    const snap = await getDoc(doc(firebase().db, 'site', 'content'))
    if (!snap.exists()) return { files: bundledFiles(), fresh: true }
    return { files: { ...bundledFiles(), ...JSON.parse(snap.data().json) }, fresh: false, updated: snap.data().updated?.toDate?.() }
  },
  imageCache: {},
  async imageUrl(ref) {
    const id = ref.slice(3)
    if (!this.imageCache[id]) {
      this.imageCache[id] = getDoc(doc(firebase().db, 'images', id)).then((s) => s.exists() ? `data:${s.data().type};base64,${s.data().data}` : '')
    }
    return this.imageCache[id]
  },
  // uploads: [{ id, base64, type }]. Photos no longer used anywhere are deleted afterwards.
  async save(files, uploads) {
    const { db, auth } = firebase()
    for (const u of uploads) await setDoc(doc(db, 'images', u.id), { data: u.base64, type: u.type, at: serverTimestamp() })
    await setDoc(doc(db, 'site', 'content'), { json: JSON.stringify(files), updated: serverTimestamp(), by: auth.currentUser?.email || '' })
    const used = findImageIds(files)
    const all = await getDocs(collection(db, 'images'))
    for (const d of all.docs) if (!used.has(d.id)) await deleteDoc(d.ref).catch(() => {})
    for (const u of uploads) this.imageCache[u.id] = Promise.resolve(`data:${u.type};base64,${u.base64}`)
  },
  refFor: (id) => `fs:${id}`,
}

export const localBackend = {
  kind: 'local',
  async load() {
    const r = await fetch('/__admin/content', { cache: 'no-store' })
    if (!r.ok) throw new Error(await r.text())
    return { files: await r.json(), fresh: false }
  },
  async imageUrl() { return '' },
  async save(files, uploads) {
    const r = await fetch('/__admin/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ files, uploads }) })
    if (!r.ok) throw new Error(await r.text())
  },
  refFor: (id) => `images/${id}.jpg`,
}
