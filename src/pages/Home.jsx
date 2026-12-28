import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Window from '../components/Window'
import Walker from '../components/Walker'
import { BadgeRow } from '../components/Badge'
import { useInView } from '../components/hooks'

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
  { lbl: 'LTspice / MATLAB', pct: 70, gold: true },
]

const toolchain = [
  ['LANGUAGES', ['C', 'Python', 'VHDL', 'TypeScript', 'JavaScript', 'SQL', 'MIPS Assembly']],
  ['EMBEDDED', ['STM32', 'Renesas', 'ESP32', 'Raspberry Pi', 'Kria KV260', 'I2C', 'SPI', 'UART', 'MIPI']],
  ['TOOLS', ['Git', 'Vivado', 'KiCad', 'OpenROAD', 'Oscilloscope', 'Multimeter', 'Linux', 'PYNQ', 'OpenCV', 'LTspice', 'MATLAB']],
]

function SkillBars() {
  const [ref, seen] = useInView(0.3)
  return (
    <div className={`skill-list${seen ? ' run' : ''}`} ref={ref}>
      {skills.map((s, i) => (
        <div className="skill-row" key={s.lbl}>
          <span className="lbl">{s.lbl}</span>
          <div className={`meter${s.gold ? ' gold' : ''}`}>
            <div className="fill" style={{ width: `${s.pct}%`, animationDelay: `${i * 90}ms` }}></div>
          </div>
          <span className="pct">{s.pct}%</span>
        </div>
      ))}
    </div>
  )
}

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
              I build digital systems from the gate level up: noise cancelling
              and processors on FPGAs, STM32 drivers, and the firmware
              in between.
            </span>
            <span className="term-line"><span className="prompt">&gt; </span><span className="cursor" aria-hidden="true"></span></span>
            <div className="hero-actions">
              <Link className="btn" to="/projects">VIEW PROJECTS</Link>
              <Link className="btn alt" to="/contact">CONTACT</Link>
            </div>
          </Window>
          <div className="hero-right">
            <Walker />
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
                style={{ width: 76, flex: 'none' }} />
              <div style={{ flex: '1 1 240px' }}>
                <p style={{ marginBottom: 12 }}>
                  Computer Engineering student at UNSW (Distinction WAM, graduating
                  Dec 2027), working as an undergraduate embedded software engineer
                  at Ness Corporation on a touchscreen home automation and alarm panel.
                </p>
                <p>
                  I also teach C, JavaScript and TypeScript at UNSW College. Before
                  Ness I built an ESP32-CAM and Raspberry Pi network that monitors
                  cattle on a 2,800 km² station.
                </p>
              </div>
            </div>
            <BadgeRow labels={['EMBEDDED', 'FPGA', 'PCB', 'C', 'SYSTEMS']} />
          </Window>
          <Window title="SKILLS.CFG">
            <SkillBars />
          </Window>
          <Window title="TOOLCHAIN.CFG" className="wide">
            <dl className="tools">
              {toolchain.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v.map(x => <span key={x}>{x}</span>)}</dd></div>
              ))}
            </dl>
          </Window>
        </div>
      </div>
    </>
  )
}
