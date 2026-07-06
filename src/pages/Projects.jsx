import Window from '../components/Window'

const projects = [
  {
    title: 'MULTI-CYCLE PROCESSOR',
    stack: 'VHDL · FPGA · Vivado',
    repo: 'https://github.com/Meczox/multicycle_processor',
    media: ['/assets/chip_fpga.png', '/assets/board_devkit.png'],
    alt: 'FPGA chip and development board',
    wide: true,
    badges: ['badge_fpga', 'badge_verilog', 'badge_systems'],
    points: [
      'Designed a 9-bit multi-cycle processor in VHDL with FSM control and a datapath architecture.',
      'Implemented instruction decoding and control signals for mv, mvi, add and sub.',
      'Built the register file, ALU and shared bus for register-transfer operations.',
    ],
  },
  {
    title: 'SMART TRASH CAN',
    stack: 'ESP32-CAM · OpenCV · Servo',
    media: ['/assets/board_esp32cam.png'],
    alt: 'ESP32-CAM development board with camera',
    badges: ['badge_embedded', 'badge_mcu', 'badge_c'],
    points: [
      'Programmed an ESP32-CAM to recognise and classify waste into recyclables, general and organics.',
      'Drove a microcontroller + servo to open the matching bin automatically.',
    ],
  },
  {
    title: 'LEETCRAFT',
    stack: 'React · TypeScript · Prisma',
    repo: 'https://github.com/devsoc-unsw/trainee-grass-25t1',
    media: ['/assets/icon_terminal.png'],
    alt: 'Terminal icon',
    badges: ['badge_cpp', 'badge_systems'],
    points: [
      'Full-stack web app that tracks LeetCode progress, goals and rewards.',
      'Fetches live stats through the LeetCode API to make study sessions more engaging.',
    ],
  },
  {
    title: 'LIVESTOCK IOT MONITOR',
    stack: 'ESP32-CAM · Raspberry Pi 5 · SQLite',
    media: ['/assets/board_rpi5.png', '/assets/board_esp32cam.png'],
    alt: 'Raspberry Pi 5 and ESP32-CAM boards',
    wide: true,
    badges: ['badge_embedded', 'badge_pcb', 'badge_mcu'],
    points: [
      'Distributed IoT system (internship project) automating cattle biometric analysis in the field.',
      'Custom object-recognition pipeline measuring phenotypic traits — nose pigmentation, horn growth direction and length — in real time.',
      'Logs traits to SQLite for data integrity in a fully offline environment.',
    ],
  },
]

export default function Projects() {
  return (
    <div className="wrap">
      <div className="sec-head" style={{ marginTop: 44 }}>
        <span className="refdes">P1–P4</span>
        <h2>PROJECTS.DIR</h2>
      </div>
      <p style={{ marginBottom: 26, maxWidth: 640, color: 'var(--ink-dim)' }}>
        Things I have designed, flashed, debugged and occasionally de-soldered.
        Gate-level to full-stack.
      </p>
      <div className="proj-grid">
        {projects.map(p => (
          <Window key={p.title} title={`${p.title}.exe`} className={p.wide ? 'wide' : ''}>
            <div className="proj-media" style={{ margin: '-22px -22px 18px', }}>
              {p.media.map(m => (
                <img key={m} className="pixel" src={m} alt={p.alt} />
              ))}
            </div>
            <div className="proj-body">
              <h3>{p.title}</h3>
              <span className="stack">{p.stack}</span>
              <ul>
                {p.points.map(pt => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="badge-row">
                {p.badges.map(b => (
                  <img key={b} src={`/assets/${b}.png`} alt={b.replace('badge_', '')} />
                ))}
              </div>
              {p.repo && (
                <a className="repo-link" href={p.repo} target="_blank" rel="noreferrer">
                  <img className="pixel" src="/assets/icon_github.png" alt="" aria-hidden="true" />
                  VIEW SOURCE
                </a>
              )}
            </div>
          </Window>
        ))}
      </div>
    </div>
  )
}
