import Window from '../components/Window'
import { useWindows } from '../components/WindowContext'

const jobs = [
  {
    when: 'APR 2026 — PRESENT',
    role: 'ENGINEERING INTERN',
    org: 'HVSTN Management Pty Ltd',
    icon: '/assets/board_esp32.png',
    iconAlt: 'ESP32 development board',
    points: [
      'Designed and deployed a distributed IoT monitoring system (ESP8266 / ESP32-CAM / Raspberry Pi 5) automating livestock biometric analysis.',
      'Built a custom object-recognition pipeline measuring phenotypic traits — cattle nose pigmentation, horn growth direction and length — with real-time image processing.',
      'Log analysed traits and metrics to SQLite, keeping data intact in an offline environment.',
    ],
  },
  {
    when: 'MAY 2025 — PRESENT',
    role: 'CASUAL ACADEMIC / TUTOR',
    org: 'UNSW College',
    icon: '/assets/icon_terminal.png',
    iconAlt: 'Terminal icon',
    points: [
      'Tutor C programming and software engineering fundamentals (JavaScript, TypeScript, Express.js).',
      'Introduce Git (GitLab), REST APIs, HTTP and Agile development workflows.',
    ],
  },
  {
    when: 'MAR 2025 — MAY 2025',
    role: 'PEER LEADER',
    org: 'UNSW College',
    icon: '/assets/misc_robot.png',
    iconAlt: 'Friendly pixel robot',
    points: [
      'Assisted students across STEM subjects — electrical, programming and physics.',
      'Provided resources for self-directed practice.',
    ],
  },
]

const courses = [
  { code: 'ELEC2133 — Analogue Electronics', mark: 'HD' },
  { code: 'ELEC2134 — Circuits & Signals', mark: 'DN' },
  { code: 'COMP3222 — Digital Circuits & Systems', mark: 'DN' },
  { code: 'COMP1521 — Computer Systems Fundamentals', mark: 'DN' },
]

export default function Experience() {
  const { closed } = useWindows()
  const visible = jobs.filter(j => !closed.includes(j.role))
  return (
    <div className="wrap">
      <div className="sec-head" style={{ marginTop: 44 }}>
        <span className="refdes">T1</span>
        <h2>WORK_LOG</h2>
      </div>
      {visible.length > 0 && (
      <div className="timeline">
        {visible.map(j => (
          <div className="t-node" key={j.role + j.when}>
            <Window title={j.role}>
              <img className="t-icon pixel" src={j.icon} alt={j.iconAlt} />
              <span className="t-when">{j.when}</span>
              <div className="t-role">{j.role}</div>
              <span className="t-org">{j.org}</span>
              <ul>
                {j.points.map(p => <li key={p}>{p}</li>)}
              </ul>
            </Window>
          </div>
        ))}
      </div>
      )}

      <div className="sec-head">
        <span className="refdes">E1</span>
        <h2>EDUCATION.ROM</h2>
      </div>
      <div className="proj-grid">
        <Window title="UNSW — B.Eng (Honours)" className="wide">
          <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            <div>
              <img className="t-icon pixel" src="/assets/chip_fpga.png" alt="FPGA chip" />
              <h3 style={{ marginBottom: 10 }}>UNIVERSITY OF NEW SOUTH WALES</h3>
              <p style={{ color: 'var(--ink)', marginBottom: 8 }}>
                B.S Engineering (Honours), Computer Engineering — expected Dec 2027.
              </p>
              <p style={{ color: 'var(--ink-dim)' }}>
                WAM: Distinction. Engineering Student Representative — nominated by the
                Computer Engineering Director of Studies for accreditation interviews.
              </p>
            </div>
            <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
              {courses.map(c => (
                <div className="grade-row" key={c.code}>
                  <span>{c.code}</span>
                  <span className={`mark ${c.mark.toLowerCase()}`}>{c.mark}</span>
                </div>
              ))}
            </div>
          </div>
        </Window>
      </div>
    </div>
  )
}
