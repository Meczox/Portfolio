import { useState } from 'react'
import Window from '../components/Window'
import AncScope from '../components/AncScope'
import { BadgeRow } from '../components/Badge'

/* tags drive the filter buttons: FPGA, EMBEDDED, SOFTWARE */
const projects = [
  {
    title: 'PLANC NOISE CANCELLING',
    stack: 'VHDL · Python · Kria KV260',
    tags: ['FPGA'],
    repo: 'https://github.com/ImundyyI/PLANC',
    scope: true,
    media: ['chip_fpga'],
    wide: true,
    badges: ['FPGA', 'VHDL', 'DSP', 'PYTHON'],
    stats: [['>11 dB', 'off sinusoidal tones'], ['~3 dB', 'off ambient noise'], ['100 MHz', 'timing met'], ['<11%', 'of FPGA resources']],
    points: [
      'Active noise cancelling built entirely in FPGA logic (1D, 50 Hz to 12 kHz), in a team of 4 selected for the industry showcase.',
      'Modelled the speaker-to-microphone path on a single DSP slice with a 1024-tap static FIR filter and history buffer in VHDL.',
      'Enabled runtime tuning of DC offset and input mux from the processing system via AXI GPIO, without resynthesis.',
    ],
  },
  {
    title: 'NFC KEYLESS ENTRY',
    stack: 'C · STM32F303RE · KiCad',
    tags: ['EMBEDDED'],
    repo: 'https://github.com/Meczox/RFID_NFC_Keyless_Entry_System',
    media: ['board_nucleo', 'board_custom_pcb'],
    badges: ['STM32', 'C', 'EMBEDDED', 'PCB'],
    repoNote: 'Firmware only. PCB files are not on GitHub yet.',
    stats: [['10 / 10', 'consecutive scans'], ['9 / 10', 'tailgaters blocked'], ['CUSTOM PCB', '2 layers, in KiCad']],
    points: [
      'Wrote PN532 (I2C), LCD and keypad drivers from datasheets on the STM32 HAL, without third-party device libraries.',
      'Blocked tailgating with a dual-LDR direction-tracking state machine and the ADC analog watchdog.',
      'Led a team of 3 to a bare-metal, role-based access system in 4 weeks.',
      'Custom KiCad PCB that replaces the Nucleo with an on-board STM32F303RE, USB-C power, 3.3 V regulation and USB-to-serial.',
    ],
  },
  {
    title: 'VECTOR PROCESSOR',
    stack: 'VHDL · Basys3 · Artix-7',
    tags: ['FPGA'],
    repo: 'https://github.com/ImundyyI/COMP3211Assignment',
    media: ['chip_fpga', 'chip_memory'],
    badges: ['FPGA', 'VHDL', 'SYSTEMS'],
    stats: [['66×', 'peak speedup vs CPU only'], ['103 MHz', 'on Artix-7']],
    points: [
      'Designed an FSM-based 1024-bit vector coprocessor (multiply, add, saturate) with a dispatcher and shared-DMEM CPU interface.',
      'Synthesised a 5-stage pipelined processor with hazard detection, forwarding and a custom ISA (17 scalar, 3 vector instructions), in a team of 5.',
    ],
  },
  {
    title: 'LIVESTOCK IOT MONITOR',
    stack: 'ESP32-CAM · Raspberry Pi 5 · SQLite',
    tags: ['EMBEDDED', 'SOFTWARE'],
    media: ['board_rpi5', 'board_esp32cam'],
    wide: true,
    badges: ['EMBEDDED', 'IOT', 'MCU'],
    repoNote: 'Source is in a private repo.',
    points: [
      'Distributed IoT system (HVSTN internship project) automating cattle biometric analysis in the field.',
      'Custom object-recognition pipeline measuring phenotypic traits such as nose pigmentation, horn growth direction and length.',
      'Logs traits to SQLite so data stays intact in a fully offline environment.',
    ],
  },
  {
    title: 'MULTI-CYCLE PROCESSOR',
    stack: 'VHDL · FPGA · Vivado',
    tags: ['FPGA'],
    repo: 'https://github.com/Meczox/multicycle_processor',
    media: ['board_devkit'],
    badges: ['FPGA', 'VHDL', 'SYSTEMS'],
    points: [
      'Designed a 9-bit multi-cycle processor in VHDL with FSM control and a datapath architecture.',
      'Implemented decoding and control signals for mv, mvi, add and sub, plus the register file, ALU and shared bus.',
    ],
  },
  {
    title: 'SMART TRASH CAN',
    stack: 'ESP32-CAM · OpenCV · Servo',
    tags: ['EMBEDDED'],
    media: ['board_esp32cam'],
    badges: ['EMBEDDED', 'MCU', 'OPENCV'],
    points: [
      'Programmed an ESP32-CAM to recognise and classify waste into recyclables, general and organics.',
      'Drove a microcontroller and servo to open the matching bin automatically.',
    ],
  },
  {
    title: 'LEETCRAFT',
    stack: 'React · TypeScript · Prisma',
    tags: ['SOFTWARE'],
    repo: 'https://github.com/devsoc-unsw/trainee-grass-25t1',
    media: ['icon_terminal'],
    wide: true,
    badges: ['REACT', 'TYPESCRIPT'],
    points: [
      'Full-stack web app that tracks LeetCode progress, goals and rewards.',
      'Fetches live stats through the LeetCode API to make study sessions more engaging.',
    ],
  },
]

const filters = ['ALL', 'FPGA', 'EMBEDDED', 'SOFTWARE']

export default function Projects() {
  const [filter, setFilter] = useState('ALL')
  const shown = projects.filter(p => filter === 'ALL' || p.tags.includes(filter))
  return (
    <div className="wrap">
      <div className="sec-head" style={{ marginTop: 44 }}>
        <span className="refdes">P1–P{projects.length}</span>
        <h1>PROJECTS.DIR</h1>
      </div>
      <p style={{ marginBottom: 20, maxWidth: 640, color: 'var(--ink-dim)' }}>
        Things I have designed, flashed, debugged and occasionally de-soldered.
        Gate-level to full-stack.
      </p>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(f => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className={`proj-grid${filter === 'ALL' ? '' : ' filtered'}`}>
        {shown.map(p => (
          <Window key={p.title} title={`${p.title}.exe`} className={p.wide ? 'wide' : ''}>
            <div className="proj-media">
              {p.media.map(m => <img key={m} src={`/assets/${m}.png`} alt="" />)}
              {p.scope && <AncScope />}
            </div>
            <div className="proj-body">
              <h2>{p.title}</h2>
              <span className="stack">{p.stack}</span>
              {p.stats && (
                <dl className="stats">
                  {p.stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}
                </dl>
              )}
              <ul>
                {p.points.map(pt => <li key={pt}>{pt}</li>)}
              </ul>
              <BadgeRow labels={p.badges} />
              {p.repo && (
                <a className="repo-link" href={p.repo} target="_blank" rel="noreferrer">
                  <img src="/assets/icon_github.png" alt="" />
                  VIEW SOURCE<span className="sr-only"> for {p.title}</span>
                </a>
              )}
              {p.repoNote && <span className="repo-note">{p.repoNote}</span>}
            </div>
          </Window>
        ))}
      </div>
    </div>
  )
}
