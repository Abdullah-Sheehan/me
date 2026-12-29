// A form for any content file: it looks at the data and draws the right inputs.
// Text pairs { en, de } get an English and a German box; lists get add, duplicate, move and delete buttons.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Copy, ImagePlus, Languages, Plus, Trash2, X } from 'lucide-react'
import { HINTS, IMAGE_KEYS, LONG_KEYS, TECH, labelFor, optionsFor } from './schema.js'

export const isPair = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'en' in v && Object.keys(v).every((k) => k === 'en' || k === 'de')
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v) && !isPair(v)

// ---------- shapes: what a new list item looks like ----------
function merge(a, b) {
  if (a === undefined) return b
  if (b === undefined) return a
  if (isPair(a) || isPair(b)) return { en: '', de: '' }
  if (Array.isArray(a) && Array.isArray(b)) { const items = [...a, ...b]; return [items.reduce((m, x) => merge(m, x), undefined)].filter((x) => x !== undefined) }
  if (isObj(a) && isObj(b)) { const o = { ...a }; for (const k in b) o[k] = merge(a[k], b[k]); return o }
  return a
}
// Every list's item shape, keyed by path (projects.allProjects[]), gathered from all content.
export function collectShapes(files) {
  const shapes = {}
  const walk = (v, sig) => {
    if (Array.isArray(v)) { for (const x of v) { shapes[sig + '[]'] = merge(shapes[sig + '[]'], x); walk(x, sig + '[]') } }
    else if (isObj(v)) for (const k in v) walk(v[k], `${sig}.${k}`)
  }
  for (const f in files) walk(files[f], f)
  return shapes
}
function blank(shape) {
  if (isPair(shape)) return { en: '', de: '' }
  if (Array.isArray(shape)) return []
  if (isObj(shape)) return Object.fromEntries(Object.entries(shape).map(([k, v]) => [k, blank(v)]))
  if (typeof shape === 'boolean') return false
  if (typeof shape === 'number') return 0
  return ''
}

// Before saving: drop empty optional fields so the site doesn't show blank boxes.
export function prune(v) {
  if (isPair(v)) return v.en === '' && (v.de ?? '') === '' ? undefined : (v.de === '' || v.de == null ? { en: v.en } : v)
  if (Array.isArray(v)) return v.map(prune).filter((x) => x !== undefined)
  if (isObj(v)) {
    const o = {}
    for (const [k, x] of Object.entries(v)) { const p = prune(x); if (p !== undefined && !(isObj(p) && !Object.keys(p).length)) o[k] = p }
    return Object.keys(o).length ? o : undefined
  }
  return v === '' ? undefined : v
}

const titleOf = (v) => {
  if (typeof v === 'string') return v
  if (isPair(v)) return v.en || v.de || ''
  if (isObj(v)) for (const k of ['title', 'name', 'label', 'place', 'school', 'org', 'group', 'kind', 'event', 'role', 'text', 'k', 'id', 'by']) { const t = titleOf(v[k]); if (t) return t }
  return ''
}

// ---------- photos ----------
const fileToJpeg = async (file) => {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
  // Firestore keeps each photo under 1 MB, so lower the quality until it fits (this also removes location data).
  for (const q of [0.86, 0.78, 0.7, 0.6, 0.5]) {
    const url = c.toDataURL('image/jpeg', q)
    const base64 = url.slice(url.indexOf(',') + 1)
    if (base64.length < 900000 || q === 0.5) return { base64, type: 'image/jpeg', url }
  }
}

function Photo({ value, onChange, ctx }) {
  const [src, setSrc] = useState('')
  const input = useRef(null)
  useEffect(() => {
    let live = true
    if (!value) setSrc('')
    else if (ctx.previews[value]) setSrc(ctx.previews[value])
    else if (value.startsWith('fs:')) ctx.backend.imageUrl(value).then((u) => live && setSrc(u))
    else setSrc(/^(https?:|data:)/.test(value) ? value : `../${value}`)
    return () => { live = false }
  }, [value, ctx])
  const pick = async (e) => {
    const file = e.target.files?.[0]; e.target.value = ''
    if (!file) return
    const out = await fileToJpeg(file)
    const id = `${Date.now().toString(36)}-${file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30)}`
    const ref = ctx.backend.refFor(id)
    ctx.addUpload({ id, ref, base64: out.base64, type: out.type, url: out.url })
    onChange(ref)
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-bg">
        {src ? <img src={src} alt="" className="h-full w-full object-cover" onError={() => setSrc('')} /> : <span className="font-mono text-[11px] text-muted">no photo</span>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <button type="button" className="adm-btn" onClick={() => input.current.click()}><ImagePlus size={15} /> Upload photo</button>
          {value && <button type="button" className="adm-btn" onClick={() => onChange('')}><X size={15} /> Remove</button>}
        </div>
        <input className="adm-input font-mono text-[13px]" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="images/photo.jpg" aria-label="Photo file name" />
      </div>
      <input ref={input} type="file" accept="image/*" hidden onChange={pick} />
    </div>
  )
}

// ---------- single values ----------
function TextBox({ value, onChange, long, mono, lang, label }) {
  const cls = `adm-input ${mono ? 'font-mono text-[13px]' : ''}`
  return long
    ? <textarea className={`${cls} min-h-[84px] resize-y`} rows={Math.min(8, Math.max(3, Math.ceil((value || '').length / 90)))} value={value ?? ''} onChange={(e) => onChange(e.target.value)} lang={lang} aria-label={label} />
    : <input className={cls} value={value ?? ''} onChange={(e) => onChange(e.target.value)} lang={lang} aria-label={label} />
}

function Pair({ value, onChange, long, label }) {
  return (
    <div className="grid gap-2">
      <div className="flex gap-2"><span className="adm-lang">EN</span><TextBox value={value.en} onChange={(en) => onChange({ ...value, en })} long={long} lang="en" label={`${label} (English)`} /></div>
      <div className="flex gap-2"><span className="adm-lang">DE</span><TextBox value={value.de ?? ''} onChange={(de) => onChange({ ...value, de })} long={long} lang="de" label={`${label} (German)`} /></div>
    </div>
  )
}

function Value({ value, onChange, keyName, sig, ctx }) {
  const label = labelFor(keyName)
  const long = LONG_KEYS.has(keyName) || (typeof value === 'string' && value.length > 90) || (isPair(value) && (value.en || '').length > 90)
  if (isPair(value)) return <Pair value={value} onChange={onChange} long={long} label={label} />
  if (typeof value === 'boolean') return <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-[rgb(var(--accent))]" checked={value} onChange={(e) => onChange(e.target.checked)} /> Yes</label>
  if (typeof value === 'number') return <input type="number" className="adm-input w-40" value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
  if (Array.isArray(value)) return <List value={value} onChange={onChange} sig={sig} keyName={keyName} ctx={ctx} />
  if (isObj(value)) return <Fields value={value} onChange={onChange} sig={sig} ctx={ctx} />
  // plain text
  if (IMAGE_KEYS.has(keyName)) return <Photo value={value} onChange={onChange} ctx={ctx} />
  const opts = optionsFor(sig, ctx.docs)
  if (opts) return (
    <select className="adm-input font-mono text-[13px]" value={value ?? ''} onChange={(e) => onChange(e.target.value)} aria-label={label}>
      {!opts.includes(value) && <option value={value}>{value || '(none)'}</option>}
      {opts.map((o) => <option key={o} value={o}>{o || '(none)'}</option>)}
    </select>
  )
  const tech = TECH.has(keyName)
  return (
    <div className="flex items-start gap-2">
      <div className="min-w-0 flex-1"><TextBox value={value} onChange={onChange} long={long} mono={tech} label={label} /></div>
      {!tech && !sig.startsWith('ui.') && <button type="button" className="adm-icon mt-1" title="Add a German version" onClick={() => onChange({ en: value, de: '' })}><Languages size={16} /></button>}
    </div>
  )
}

// ---------- objects ----------
function Fields({ value, onChange, sig, ctx, optional, filter }) {
  const shape = ctx.shapes[sig]
  const missing = optional && shape ? Object.keys(shape).filter((k) => !(k in value)) : []
  const keys = Object.keys(value).filter((k) => !filter || k.toLowerCase().includes(filter) || titleOf(value[k]).toLowerCase().includes(filter))
  return (
    <div className="grid gap-4">
      {keys.map((k) => (
        <div key={k} className="grid gap-1.5" data-field={k}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-medium text-ink/90">{sig.startsWith('ui') ? k : labelFor(k)}</span>
            {optional && <button type="button" className="adm-icon h-6 w-6" title={`Remove ${labelFor(k)}`} onClick={() => { const o = { ...value }; delete o[k]; onChange(o) }}><X size={14} /></button>}
          </div>
          <Value value={value[k]} onChange={(x) => onChange({ ...value, [k]: x })} keyName={k} sig={`${sig}.${k}`} ctx={ctx} />
          {HINTS[k] && <p className="text-[12px] text-muted">{HINTS[k]}</p>}
        </div>
      ))}
      {missing.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-t border-line/60 pt-3">
          <span className="text-[12px] text-muted">Add field:</span>
          {missing.map((k) => <button key={k} type="button" className="adm-btn min-h-[28px] px-2 text-[12px]" onClick={() => onChange({ ...value, [k]: blank(shape[k]) })}><Plus size={13} /> {labelFor(k)}</button>)}
        </div>
      )}
    </div>
  )
}

// ---------- lists ----------
function List({ value, onChange, sig, keyName, ctx }) {
  const itemSig = sig + '[]'
  const shape = ctx.shapes[itemSig]
  const [open, setOpen] = useState(() => new Set())
  const simple = value.length ? value.every((x) => !isObj(x) && !Array.isArray(x)) : !isObj(shape)
  const set = (i, x) => onChange(value.map((y, j) => (j === i ? x : y)))
  const move = (i, d) => { const a = [...value]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); setOpen(new Set()) }
  const remove = (i) => { if (!simple && !window.confirm(`Delete "${titleOf(value[i]) || 'this item'}"?`)) return; onChange(value.filter((_, j) => j !== i)); setOpen(new Set()) }
  const add = (at = value.length, item) => {
    const fresh = item ?? (shape !== undefined ? blank(shape) : { en: '', de: '' })
    const a = [...value]; a.splice(at, 0, fresh); onChange(a)
    setOpen(new Set([at]))
  }
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })
  const tools = (i) => (
    <div className="flex shrink-0 items-center">
      <button type="button" className="adm-icon" title="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={15} /></button>
      <button type="button" className="adm-icon" title="Move down" disabled={i === value.length - 1} onClick={() => move(i, 1)}><ArrowDown size={15} /></button>
      {!simple && <button type="button" className="adm-icon" title="Duplicate" onClick={() => add(i + 1, structuredClone(value[i]))}><Copy size={15} /></button>}
      <button type="button" className="adm-icon hover:!text-red-400" title="Delete" onClick={() => remove(i)}><Trash2 size={15} /></button>
    </div>
  )
  return (
    <div className="grid gap-2">
      {value.map((item, i) => simple ? (
        <div key={i} className="flex items-start gap-2" data-item={i}>
          <div className="min-w-0 flex-1"><Value value={item} onChange={(x) => set(i, x)} keyName={keyName} sig={itemSig} ctx={ctx} /></div>
          {tools(i)}
        </div>
      ) : (
        <div key={i} className="rounded-xl border border-line bg-bg/40" data-item={i}>
          <div className="flex items-center gap-2 pl-2 pr-1">
            <button type="button" className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2 text-left" onClick={() => toggle(i)} aria-expanded={open.has(i)}>
              {open.has(i) ? <ChevronDown size={16} className="shrink-0 text-accent-ink" /> : <ChevronRight size={16} className="shrink-0 text-muted" />}
              <span className="font-mono text-[11px] text-muted">{i + 1}</span>
              <span className="truncate font-medium">{titleOf(item) || <em className="text-muted">New item</em>}</span>
            </button>
            {tools(i)}
          </div>
          {open.has(i) && <div className="border-t border-line px-4 py-4">
            {isObj(item) ? <Fields value={item} onChange={(x) => set(i, x)} sig={itemSig} ctx={ctx} optional /> : <Value value={item} onChange={(x) => set(i, x)} keyName={keyName} sig={itemSig} ctx={ctx} />}
          </div>}
        </div>
      ))}
      <button type="button" className="adm-btn justify-self-start border-dashed" onClick={() => add()}><Plus size={15} /> Add {simple ? 'line' : 'item'}</button>
    </div>
  )
}

// ---------- one content file ----------
export function FileEditor({ file, data, onChange, ctx }) {
  const [filter, setFilter] = useState('')
  const big = file === 'ui'
  const top = useMemo(() => Object.keys(data), [data])
  return (
    <div className="grid gap-6">
      {big && <input className="adm-input" placeholder="Search words..." value={filter} onChange={(e) => setFilter(e.target.value.toLowerCase())} />}
      {top.map((k) => (
        <section key={k} className="card p-5 sm:p-6">
          {top.length > 1 && <h2 className="mb-4 font-display text-xl font-semibold">{labelFor(k)}</h2>}
          {isObj(data[k])
            ? <Fields value={data[k]} onChange={(x) => onChange({ ...data, [k]: x })} sig={`${file}.${k}`} ctx={ctx} filter={big ? filter : ''} />
            : <Value value={data[k]} onChange={(x) => onChange({ ...data, [k]: x })} keyName={k} sig={`${file}.${k}`} ctx={ctx} />}
        </section>
      ))}
    </div>
  )
}
