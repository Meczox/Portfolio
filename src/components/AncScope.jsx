/* Decorative scope: noise + anti-noise = a nearly flat residual.
   Each wave repeats every 80px, so sliding by 80px loops seamlessly. */
const wave = (amp, phase = 0) => {
  let d = ''
  for (let x = -80; x <= 320; x += 4) {
    const y = Math.round((Math.sin((x / 80) * 2 * Math.PI + phase) * amp) / 2) * 2
    d += d ? `H${x}V${y}` : `M${x} ${y}`
  }
  return d
}
const rows = [
  { lbl: 'NOISE', y: 20, amp: 12, cls: 'noise' },
  { lbl: 'ANTI', y: 54, amp: 12, phase: Math.PI, cls: 'anti' },
  { lbl: 'SUM', y: 84, amp: 3, cls: 'sum' },
]

export default function AncScope() {
  return (
    <svg className="scope" viewBox="0 0 300 100" role="img"
      aria-label="Noise and an opposite anti-noise wave adding up to a nearly flat signal">
      {rows.map(r => (
        <g key={r.lbl}>
          <text x="6" y={r.y + 5}>{r.lbl}</text>
          <svg x="54" y={r.y - 16} width="240" height="32" viewBox="0 -16 240 32">
            <path className={`wave ${r.cls}`} d={wave(r.amp, r.phase)} />
          </svg>
        </g>
      ))}
    </svg>
  )
}
