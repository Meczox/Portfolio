import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Window from '../components/Window'

const typedLines = [
  'Hello, World!',
  'Computer Engineering @ UNSW',
  'Embedded systems / FPGA / PCBs',
]

function useTyped(lines) {
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [state, setState] = useState(
    reduced ? { line: lines.length, chars: 0 } : { line: 0, chars: 0 }
  )
  useEffect(() => {
    if (reduced) return
    if (state.line >= lines.length) return
    const current = lines[state.line]
    const t = setTimeout(() => {
      if (state.chars < current.length) {
        setState({ line: state.line, chars: state.chars + 1 })
      } else {
        setState({ line: state.line + 1, chars: 0 })
      }
    }, state.chars === 0 ? 380 : 34)
    return () => clearTimeout(t)
  }, [state, lines, reduced])
  return lines.map((l, i) => {
    if (i < state.line) return l
    if (i === state.line) return l.slice(0, state.chars)
    return ''
  })
}

const skills = [
  { lbl: 'C / MIPS', pct: 90 },
  { lbl: 'VHDL / Vivado', pct: 85 },
  { lbl: 'Python / OpenCV', pct: 85 },
  { lbl: 'React / TS', pct: 80 },
  { lbl: 'SQL / Postgres', pct: 75 },
  { lbl: 'LTSpice / MATLAB', pct: 70, gold: true },
]

export default function Home() {
  const lines = useTyped(typedLines)
  return (
    <>
      <div className="wrap">
        <div className="hero">
          <Window title="kbun@unsw: ~/portfolio" console>
            {lines.map((l, i) => (
              <span className="term-line" key={i}>
                {(l || i === 0) && <span className="prompt">&gt; </span>}{l}
              </span>
            ))}
            <h1 className="hero-name">KONGMONY BUN</h1>
            <span className="term-line" style={{ color: 'var(--ink-dim)' }}>
              I design digital systems from the gate level up — processors in
              VHDL, camera-driven IoT rigs, and the firmware in between.
            </span>
            <span className="term-line"><span className="prompt">&gt; </span><span className="cursor" aria-hidden="true"></span></span>
            <div className="hero-actions">
              <Link className="btn" to="/projects">VIEW PROJECTS</Link>
              <Link className="btn alt" to="/contact">CONTACT</Link>
            </div>
          </Window>
          <div className="hero-right">
            <div className="walk-stage">
              <div className="walker" role="img"
                aria-label="Pixel-art engineer walking back and forth"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="sec-head">
          <span className="refdes">U1</span>
          <h2>ABOUT_ME.TXT</h2>
        </div>
        <div className="proj-grid">
          <Window title="ABOUT ME">
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <img className="pixel" src="/assets/avatar.png" alt="Pixel-art Kongmony in a red coat"
                style={{ width: 78, flex: 'none' }} />
              <div style={{ flex: '1 1 240px' }}>
                <p style={{ marginBottom: 12 }}>
                  Third-year Computer Engineering student at UNSW (Distinction WAM,
                  graduating Dec 2027). Currently an engineering intern building a
                  distributed IoT system that reads cattle biometrics off ESP32-CAMs
                  in the field — no cloud, no excuses.
                </p>
                <p>
                  I also tutor C and software engineering at UNSW College, and I was
                  nominated by the Computer Engineering Director of Studies to represent
                  UNSW Engineering in accreditation interviews.
                </p>
              </div>
            </div>
            <div className="badge-row" style={{ marginTop: 18 }}>
              <img src="/assets/badge_embedded.png" alt="Embedded" />
              <img src="/assets/badge_fpga.png" alt="FPGA" />
              <img src="/assets/badge_pcb.png" alt="PCB" />
              <img src="/assets/badge_c.png" alt="C" />
              <img src="/assets/badge_systems.png" alt="Systems" />
            </div>
          </Window>
          <Window title="SKILLS.CFG">
            <div className="skill-list">
              {skills.map(s => (
                <div className="skill-row" key={s.lbl}>
                  <span className="lbl">{s.lbl}</span>
                  <div className={`bar${s.gold ? ' gold' : ''}`}>
                    <div className="fill" style={{ width: `${s.pct}%` }}></div>
                  </div>
                  <span className="pct">{s.pct}%</span>
                </div>
              ))}
            </div>
          </Window>
        </div>

      </div>
    </>
  )
}
