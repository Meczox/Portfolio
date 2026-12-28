/* Pixel badge drawn in CSS, so any label stays sharp at any size. */
const tones = {
  FPGA: 'green', VHDL: 'purple', EMBEDDED: 'blue', MCU: 'indigo', STM32: 'indigo',
  PCB: 'gold', C: 'slate', DSP: 'red', SYSTEMS: 'red', PYTHON: 'gold',
  OPENCV: 'green', IOT: 'purple', REACT: 'blue', TYPESCRIPT: 'indigo',
}

export default function Badge({ label }) {
  return <span className={`badge ${tones[label] ?? 'slate'}`}>{label}</span>
}

export function BadgeRow({ labels }) {
  return (
    <div className="badge-row">
      {labels.map(l => <Badge key={l} label={l} />)}
    </div>
  )
}
