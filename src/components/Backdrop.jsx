// Rising embers in the backdrop: fixed positions, sizes and timings so they look random but never change between renders.
export const embers = [[6,3,14,0,30],[14,2,18,6,-24],[23,4,16,2,40],[31,2,22,9,-30],[42,3,15,4,26],[50,2,19,12,-20],[58,4,17,1,34],[66,2,21,7,-36],[74,3,14,3,22],[82,2,20,10,-28],[90,3,16,5,30],[96,2,23,13,-22]]
  .map(([x, s, d, w, sway]) => ({ '--x': `${x}%`, '--s': `${s}px`, '--d': `${d}s`, '--w': `-${w}s`, '--sway': `${sway}px` }))

// The animated background behind every page (styles: .backdrop in index.css).
export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="bd-orb bd-orb-1" /><div className="bd-orb bd-orb-2" /><div className="bd-orb bd-orb-3" />
      <div className="bd-rings"><div className="bd-ring" /><div className="bd-ring" /><div className="bd-ring" /></div>
      <div className="bd-dots" /><div className="bd-grid" /><div className="bd-scan" />
      <div className="bd-embers">{embers.map((e, k) => <span key={k} style={e} />)}</div>
    </div>
  )
}
