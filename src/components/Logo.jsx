// The "Sh33han" wordmark.


// "Sh33han" wordmark: angular stroke letters, the two 3s in the accent colour, and glowing circuit nodes.
export function Logo({ className = '' }) {
  return (
    <svg viewBox="-2 -2 116 23" fill="none" strokeWidth="2.6" strokeLinecap="square" className={className} aria-hidden="true">
      <path d="M 11 1 H 3 L 1 3 V 8 L 3 10 H 9 L 11 12 V 17 L 9 19 H 0 M 16 0 V 19 M 16 8 H 24 L 26 10 V 19 M 61 0 V 19 M 61 8 H 69 L 71 10 V 19 M 76 8 H 84 L 86 10 V 19 H 78 L 76 17 V 15 L 78 13 H 86 M 91 19 V 8 H 99 L 101 10 V 19" stroke="currentColor" />
      <path d="M 30 1 H 39 L 41 3 V 8 L 39 10 H 34 M 39 10 L 41 12 V 17 L 39 19 H 30 M 45 1 H 54 L 56 3 V 8 L 54 10 H 49 M 54 10 L 56 12 V 17 L 54 19 H 45" className="stroke-accent-ink" />
      <path d="M102 19 H107" className="stroke-accent-ink" strokeWidth="1.4" />
      <circle cx="110" cy="19" r="2" className="logo-node fill-accent" />
      <circle cx="16" cy="0" r="1.7" className="logo-node fill-accent" style={{ animationDelay: '1.2s' }} />
    </svg>
  )
}

/* ---------- Sidebar menu ---------- */
