import Window from '../components/Window'
import { useWindows } from '../components/WindowContext'

const jobs = [
  {
    when: 'NOV 2026 — PRESENT',
    file: 'NESS.LOG',
    role: 'UNDERGRADUATE EMBEDDED SOFTWARE ENGINEER',
    org: 'Ness Corporation, Seven Hills NSW',
    icon: '/assets/chip_mcu.png',
    iconAlt: 'Microcontroller chip',
    points: [
      'Ported 2-way radio firmware from CodeWarrior to Renesas e2 studio for a touchscreen home automation and alarm panel, verified by testing with a key fob.',
      'Brought up the MIPI display and DAC audio output on the panel, which users touch to arm and disarm the alarm.',
    ],
  },
  {
    when: 'APR 2026 — SEPT 2026',
    file: 'HVSTN.LOG',
    role: 'ENGINEERING INTERN',
    org: 'HVSTN Management, Daly Waters NT (remote)',
    icon: '/assets/board_esp32.png',
    iconAlt: 'ESP32 development board',
    points: [
      'Replaced manual livestock checks across a 2,800 km² station with a multi-node ESP32-CAM and Raspberry Pi network that filters data on-node in SQLite.',
      'Cut transport costs by up to an estimated $5,000 per order.',
      'Reduced manual labour by an estimated 66% with an image-processing model for body condition scoring.',
    ],
  },
  {
    when: 'MAY 2025 — PRESENT',
    file: 'UNSW_COLLEGE.LOG',
    role: 'CASUAL ACADEMIC',
    org: 'UNSW College, Sydney NSW',
    icon: '/assets/icon_terminal.png',
    iconAlt: 'Terminal icon',
    points: [
      'Taught 6 terms of C, JavaScript and TypeScript to classes of up to 30 students, with 80% of teams delivering a working Express.js backend integrated with the course frontend.',
      'Introduced Git, GitLab, REST APIs, HTTP and Agile workflows for version-controlled TypeScript team projects.',
    ],
  },
  {
    when: 'MAR 2025 — MAY 2025',
    file: 'PEER_LEADER.LOG',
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
  const visible = jobs.filter(j => !closed.includes(j.file))
  return (
    <div className="wrap">
      <div className="sec-head" style={{ marginTop: 44 }}>
        <span className="refdes">T1</span>
        <h1>WORK_LOG</h1>
      </div>
      {visible.length > 0 && (
      <div className="timeline">
        {visible.map(j => (
          <div className="t-node" key={j.role + j.when}>
            <Window title={j.file}>
              <img className="t-icon" src={j.icon} alt={j.iconAlt} />
              <span className="t-when">{j.when}</span>
              <h2 className="t-role">{j.role}</h2>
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
              <img className="t-icon" src="/assets/chip_fpga.png" alt="FPGA chip" />
              <h3 style={{ marginBottom: 10 }}>UNIVERSITY OF NEW SOUTH WALES</h3>
              <p style={{ color: 'var(--ink)', marginBottom: 8 }}>
                Bachelor of Engineering (Honours), Computer Engineering. Expected Dec 2027.
              </p>
              <p style={{ color: 'var(--ink-dim)' }}>
                Distinction WAM. Nominated by the Director of Studies as Engineering
                Student Representative for UNSW accreditation interviews.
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
        <Window title="S3B — SHORT COURSE" className="wide">
          <img className="t-icon short" src="/assets/chip_flash.png" alt="" />
          <span className="t-when">DEC 2026</span>
          <h3 style={{ margin: '6px 0 8px' }}>DIGITAL IC DESIGN (RTL TO GDSII)</h3>
          <span className="t-org">Semiconductor Sector Service Bureau (S3B)</span>
        </Window>
      </div>
    </div>
  )
}
