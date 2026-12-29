// Drawings used instead of photos (rover, network).
import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { t } from '../i18n.js'

// Blueprint-style line drawings for the project cards. Strokes use currentColor; highlights use the accent.

const A = 'rgb(var(--accent))'

export function RoverArt() {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Line drawing of a six-wheeled rocker-bogie Mars rover">
      <line x1="30" y1="202" x2="370" y2="202" strokeDasharray="2 6" opacity=".5" />
      <g className="rover-body">
      {/* body */}
      <rect x="150" y="92" width="150" height="40" rx="4" />
      <line x1="150" y1="112" x2="300" y2="112" opacity=".35" />
      <rect x="165" y="99" width="26" height="8" rx="1.5" stroke={A} />
      {/* solar panel */}
      <path d="M156 92 L172 80 L288 80 L298 92" opacity=".7" />
      {/* mast + camera */}
      <line x1="278" y1="80" x2="278" y2="40" />
      <g className="mastcam">
        <rect x="262" y="26" width="34" height="14" rx="3" />
        <circle cx="288" cy="33" r="3.5" stroke={A} />
      </g>
      {/* antenna */}
      <line x1="196" y1="80" x2="196" y2="56" />
      <circle cx="196" cy="52" r="4" />
      {/* arm */}
      <path d="M150 116 L118 98 L96 122" />
      <circle cx="118" cy="98" r="3.5" stroke={A} />
      <path d="M96 122 L88 130 M96 122 L102 132" />
      {/* rocker-bogie */}
      <path d="M225 132 L225 140 L290 182" />
      <path d="M225 140 L138 150" />
      <path d="M138 150 L92 182 M138 150 L170 182" />
      <circle cx="225" cy="140" r="4" stroke={A} />
      <circle cx="138" cy="150" r="4" stroke={A} />
      {/* wheels */}
      {[92, 170, 290].map((x) => (
        <g key={x} className="wheel">
          <circle cx={x} cy="184" r="17" />
          <circle cx={x} cy="184" r="5" />
          {[0, 60, 120].map((a) => (
            <line key={a} x1={x + 17 * Math.cos((a * Math.PI) / 180)} y1={184 + 17 * Math.sin((a * Math.PI) / 180)} x2={x - 17 * Math.cos((a * Math.PI) / 180)} y2={184 - 17 * Math.sin((a * Math.PI) / 180)} opacity=".35" />
          ))}
        </g>
      ))}
      </g>
      {/* dimension line */}
      <g stroke={A} strokeWidth="1.2">
        <line x1="92" y1="226" x2="290" y2="226" />
        <line x1="92" y1="219" x2="92" y2="233" />
        <line x1="290" y1="219" x2="290" y2="233" />
        <path d="M100 222 L92 226 L100 230 M282 222 L290 226 L282 230" />
      </g>
      <text x="191" y="244" textAnchor="middle" fill={A} stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="11">wheelbase</text>
      <text x="304" y="36" fill="currentColor" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity=".7">mast cam</text>
      <text x="58" y="94" fill="currentColor" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity=".7">arm</text>
    </svg>
  )
}

function Uav({ x, y }) {
  return (
    <g>
      <line x1={x - 16} y1={y - 10} x2={x + 16} y2={y + 10} />
      <line x1={x + 16} y1={y - 10} x2={x - 16} y2={y + 10} />
      {[[-16, -10], [16, -10], [-16, 10], [16, 10]].map(([dx, dy]) => (
        <ellipse key={dx + ',' + dy} cx={x + dx} cy={y + dy} rx="8" ry="2.5" />
      ))}
      <rect x={x - 6} y={y - 5} width="12" height="10" rx="2" fill="rgb(var(--surface))" stroke={A} />
    </g>
  )
}

function Ugv({ x, y }) {
  return (
    <g>
      <rect x={x - 20} y={y - 11} width="40" height="16" rx="3" fill="rgb(var(--surface))" stroke={A} />
      <circle cx={x - 12} cy={y + 8} r="5" fill="rgb(var(--surface))" />
      <circle cx={x + 12} cy={y + 8} r="5" fill="rgb(var(--surface))" />
      <line x1={x + 6} y1={y - 11} x2={x + 6} y2={y - 19} />
    </g>
  )
}

export const NODES = [
  { x: 110, y: 58, kind: 'UAV', name: 'Scout UAV', task: 'surveys the damage zone from above' },
  { x: 292, y: 52, kind: 'UAV', name: 'Relay UAV', task: 'keeps every agent connected' },
  { x: 78, y: 178, kind: 'UGV', name: 'LiDAR UGV', task: 'maps and navigates GPS-denied rubble' },
  { x: 322, y: 172, kind: 'UGV', name: 'Detect UGV', task: 'searches for and detects people' },
  { x: 200, y: 205, kind: 'BASE', name: 'Base', task: 'ground station that collects the picture' },
]
const LINKS = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]

function Base({ x, y }) {
  return (
    <g>
      <rect x={x - 16} y={y - 10} width="32" height="18" rx="2" fill="rgb(var(--surface))" stroke={A} />
      <line x1={x} y1={y - 10} x2={x} y2={y - 22} />
      <path d={`M${x - 6} ${y - 26} Q${x} ${y - 31} ${x + 6} ${y - 26}`} />
    </g>
  )
}

export function NetworkArt() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(null)
  const on = (l) => sel !== null && l.includes(sel)
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 400 250" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Diagram of a scout drone, a relay drone and a base station, with a planned LiDAR ground vehicle and a planned detection ground vehicle, linked around an earthquake epicentre">
        {[14, 30, 48].map((r, i) => (
          <circle key={r} cx="200" cy="128" r={r} stroke={A} opacity={0.9 - i * 0.28} strokeDasharray={i ? '3 5' : undefined} />
        ))}
        <circle cx="200" cy="128" r="3" fill={A} stroke="none" />
        {LINKS.map((l) => {
          const [a, b] = l.map((k) => NODES[k])
          const d = `M${a.x} ${a.y} L${b.x} ${b.y}`
          const plan = a.planned || b.planned
          return (
            <g key={l.join('-')}>
              <path d={d} strokeDasharray="4 6" strokeWidth={on(l) ? 2 : 1.2} stroke={on(l) ? A : 'currentColor'} opacity={(sel === null ? 0.45 : on(l) ? 1 : 0.15) * (plan ? 0.45 : 1)} style={{ transition: 'all .3s' }} />
              {!reduce && !plan && (sel === null || on(l)) && (
                <circle r="2.6" fill={A} stroke="none">
                  <animateMotion dur={`${2.2 + ((l[0] + l[1]) % 3) * 0.7}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          )
        })}
        {NODES.map((n, i) => (
          <g key={i} opacity={n.planned ? 0.5 : 1} strokeDasharray={n.planned ? '3 3' : undefined}>
            {n.kind === 'UAV' ? <Uav x={n.x} y={n.y} /> : n.kind === 'UGV' ? <Ugv x={n.x} y={n.y} /> : <Base x={n.x} y={n.y} />}
          </g>
        ))}
        <g fill="currentColor" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity=".75">
          {NODES.map((n, i) => <text key={i} x={n.x} y={n.kind === 'UAV' ? n.y - 24 : n.y + 30} textAnchor="middle" opacity={n.planned ? 0.6 : 1}>{n.name}{n.planned ? ` (${t('planned')})` : ''}</text>)}
          <text x="200" y="88" textAnchor="middle" fill={A}>epicentre</text>
        </g>
      </svg>
      {NODES.map((n, i) => (
        <button key={i} type="button" onClick={() => setSel(sel === i ? null : i)} aria-pressed={sel === i}
          aria-label={`${n.name}: ${n.task}`}
          className={`absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full transition ${sel === i ? 'ring-2 ring-accent' : 'hover:ring-1 hover:ring-accent/60'}`}
          style={{ left: `${(n.x / 400) * 100}%`, top: `${(n.y / 250) * 100}%` }} />
      ))}
      <p className={`absolute inset-x-0 -bottom-[26px] font-mono text-[12px] text-accent-ink ${sel === null ? 'text-muted' : ''}`} aria-live="polite">
        {sel === null ? t('Tap a node to see its job') : `${NODES[sel].name}${NODES[sel].planned ? ` (${t('planned')})` : ''} → ${t(NODES[sel].task)}`}
      </p>
    </div>
  )
}
