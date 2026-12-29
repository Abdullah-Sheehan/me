// The admin dashboard: sign in, pick a part of the site on the left, edit, then Save.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check, Download, ExternalLink, LoaderCircle, LogOut, RotateCcw, Save, TriangleAlert } from 'lucide-react'
import { Logo } from '../src/components/Logo.jsx'
import { FILES } from './schema.js'
import { FileEditor, collectShapes, prune } from './Editor.jsx'
import { firebaseBackend, firebaseReady, localBackend } from './backend.js'

const SITE = '../'
const clean = (files) => Object.fromEntries(Object.entries(files).map(([k, v]) => [k, prune(v) ?? {}]))
const snapshot = (files) => JSON.stringify(clean(files))
// Saves all content as one JSON file on your computer (photos uploaded to Firebase stay there).
function backup(files) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(files, null, 2)], { type: 'application/json' }))
  a.download = `site-content-${new Date().toISOString().slice(0, 10)}.json`
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export function AdminApp() {
  const local = import.meta.env.DEV && new URLSearchParams(location.search).has('local')
  if (local) return <Dashboard backend={localBackend} user={{ email: 'local files' }} />
  if (!firebaseReady()) return <NotConnected />
  return <FirebaseGate />
}

function Shell({ children }) {
  return <div className="flex min-h-screen items-center justify-center p-5"><div className="card w-full max-w-md p-7 sm:p-9">{children}</div></div>
}

function NotConnected() {
  return (
    <Shell>
      <Logo className="h-7" />
      <h1 className="mt-6 font-display text-2xl font-semibold">Firebase isn't connected yet</h1>
      <p className="mt-3 text-muted">Paste your Firebase web config into <code className="font-mono text-accent-ink">src/firebase-config.js</code>, push, and this page becomes your login. The steps are in the README under "Admin dashboard".</p>
      {import.meta.env.DEV && <a className="btn-primary mt-6" href="?local">Edit the files on this computer</a>}
    </Shell>
  )
}

function FirebaseGate() {
  const [user, setUser] = useState(undefined)
  useEffect(() => firebaseBackend.onUser(setUser), [])
  if (user === undefined) return <Shell><LoaderCircle className="mx-auto animate-spin text-accent-ink" /></Shell>
  if (!user) return <Login />
  return <Dashboard backend={firebaseBackend} user={user} />
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setMsg('')
    try { await firebaseBackend.signIn(email.trim(), password) }
    catch (err) {
      const c = err.code || ''
      setMsg(c.includes('too-many') ? 'Too many tries. Wait a few minutes, or reset your password.' : c.includes('network') ? 'No connection. Check your internet.' : 'Wrong email or password.')
      setBusy(false)
    }
  }
  const reset = async () => {
    if (!email.trim()) return setMsg('Type your email first, then press "Forgot password".')
    try { await firebaseBackend.resetPassword(email.trim()) } catch {}
    setMsg('If that email has an account, a reset link is on its way.')
  }
  return (
    <Shell>
      <Logo className="h-7" />
      <h1 className="mt-6 font-display text-2xl font-semibold">Sign in</h1>
      <form className="mt-6 grid gap-4" onSubmit={submit}>
        <label className="grid gap-1.5 text-sm">Email<input className="field" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="grid gap-1.5 text-sm">Password<input className="field" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {msg && <p className="text-sm text-accent-ink" role="alert">{msg}</p>}
        <button className="btn-primary justify-center" disabled={busy}>{busy ? <LoaderCircle size={18} className="animate-spin" /> : null} Sign in</button>
        <button type="button" className="text-sm text-muted hover:text-accent-ink" onClick={reset}>Forgot password</button>
      </form>
    </Shell>
  )
}

function Dashboard({ backend, user }) {
  const [files, setFiles] = useState(null)
  const [saved, setSaved] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState(null) // { kind: 'busy' | 'ok' | 'err', text }
  const [active, setActive] = useState(() => (location.hash.slice(1) && FILES.some((f) => f.file === location.hash.slice(1)) ? location.hash.slice(1) : 'profile'))
  const [uploads, setUploads] = useState([])
  const original = useRef(null)

  const load = useCallback(async () => {
    setError('')
    try {
      const r = await backend.load()
      original.current = r.files
      setFiles(structuredClone(r.files)); setSaved(r.fresh ? '' : snapshot(r.files)); setUploads([])
      if (r.fresh) setStatus({ kind: 'ok', text: 'Nothing saved yet: showing the text built into the site. Your first Save makes it live.' })
    } catch (e) { setError(e.code === 'permission-denied' ? 'This account may not read the content. Check the Firestore rules (README).' : e.message) }
  }, [backend])
  useEffect(() => { load() }, [load])
  useEffect(() => { location.hash = active; window.scrollTo(0, 0) }, [active])

  const shapes = useMemo(() => (original.current ? collectShapes(original.current) : {}), [files === null])
  const dirty = files && snapshot(files) !== saved
  const changed = files ? FILES.filter((f) => saved && JSON.stringify(clean({ x: files[f.file] }).x) !== JSON.stringify(JSON.parse(saved)[f.file])).map((f) => f.file) : []
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const previews = useMemo(() => Object.fromEntries(uploads.map((u) => [u.ref, u.url])), [uploads])
  const ctx = useMemo(() => ({ backend, docs: files || {}, shapes, previews, addUpload: (u) => setUploads((a) => [...a, u]) }), [backend, files, shapes, previews])

  const save = async () => {
    setStatus({ kind: 'busy', text: 'Saving...' })
    try {
      const out = clean(files)
      const text = JSON.stringify(out)
      const used = uploads.filter((u) => text.includes(`"${u.ref}"`))
      await backend.save(out, used)
      setSaved(snapshot(files)); setUploads([])
      setStatus({ kind: 'ok', text: backend.kind === 'local' ? 'Saved to the files. The dev site updates by itself.' : 'Saved. It is live: reload the site to see it.' })
    } catch (e) {
      setStatus({ kind: 'err', text: e.code === 'permission-denied' ? 'Not saved: this account may not change the site (check the Firestore rules).' : `Not saved: ${e.message}` })
    }
  }
  const discard = () => { if (window.confirm('Throw away all unsaved changes?')) { setFiles(structuredClone(saved ? JSON.parse(saved) : original.current)); setUploads([]); setStatus(null) } }

  const meta = FILES.find((f) => f.file === active)
  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="border-b border-line bg-surface/60 p-4 lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-5">
        <div className="flex items-center justify-between lg:block">
          <Logo className="h-6" />
          <p className="font-mono text-[11px] text-muted lg:mt-2">Dashboard</p>
        </div>
        <select className="adm-input mt-4 lg:hidden" value={active} onChange={(e) => setActive(e.target.value)} aria-label="Part of the site">
          {FILES.map((f) => <option key={f.file} value={f.file}>{f.title}{changed.includes(f.file) ? ' •' : ''}</option>)}
        </select>
        <nav className="mt-6 hidden gap-0.5 lg:grid" aria-label="Parts of the site">
          {FILES.map((f) => (
            <button key={f.file} onClick={() => setActive(f.file)} className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-[14px] transition ${active === f.file ? 'bg-accent/15 text-accent-ink' : 'text-muted hover:bg-accent/5 hover:text-ink'}`}>
              {f.title}{changed.includes(f.file) && <span className="h-2 w-2 rounded-full bg-accent" title="Unsaved changes" />}
            </button>
          ))}
        </nav>
        <div className="mt-6 hidden border-t border-line pt-4 text-[13px] text-muted lg:block">
          <p className="truncate">{user.email}</p>
          {files && <button className="mt-2 flex items-center gap-1.5 hover:text-accent-ink" onClick={() => backup(clean(files))}><Download size={14} /> Download a backup</button>}
          {backend.signOut && <button className="mt-2 inline-flex items-center gap-1.5 hover:text-accent-ink" onClick={() => (!dirty || window.confirm('You have unsaved changes. Sign out anyway?')) && backend.signOut()}><LogOut size={14} /> Sign out</button>}
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-2 border-b border-line bg-bg/90 px-4 py-3 backdrop-blur sm:px-8">
        <h1 className="mr-auto font-display text-lg font-semibold">{meta.title}</h1>
        <a className="adm-btn" href={SITE} target="_blank" rel="noreferrer"><ExternalLink size={15} /> View site</a>
        <button className="adm-btn" onClick={discard} disabled={!dirty}><RotateCcw size={15} /> Discard</button>
        <button className="btn-primary min-h-[36px] px-4 text-sm disabled:opacity-50 disabled:pointer-events-none" onClick={save} disabled={!dirty || status?.kind === 'busy'}><Save size={16} /> {dirty ? 'Save' : 'Saved'}</button>
        {backend.signOut && <button className="adm-icon lg:hidden" title="Sign out" onClick={() => (!dirty || window.confirm('You have unsaved changes. Sign out anyway?')) && backend.signOut()}><LogOut size={16} /></button>}
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-8">
        {status && (
          <p role="status" className={`mb-5 flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${status.kind === 'err' ? 'border-red-400/50 text-red-300' : 'border-accent/30 text-accent-ink'}`}>
            {status.kind === 'busy' ? <LoaderCircle size={15} className="animate-spin" /> : status.kind === 'err' ? <TriangleAlert size={15} /> : <Check size={15} />} {status.text}
          </p>
        )}
        <p className="mb-5 text-muted">{meta.hint} Empty fields are left out of the site.</p>
        {error ? <p className="text-red-300">{error} <button className="adm-btn ml-2" onClick={load}>Try again</button></p>
          : !files ? <LoaderCircle className="animate-spin text-accent-ink" />
          : <FileEditor key={active} file={active} data={files[active]} onChange={(d) => setFiles((f) => ({ ...f, [active]: d }))} ctx={ctx} />}
      </main>
    </div>
  )
}
