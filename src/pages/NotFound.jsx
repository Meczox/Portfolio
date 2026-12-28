import { Link, useLocation } from 'react-router-dom'
import Window from '../components/Window'

export default function NotFound() {
  const { pathname } = useLocation()
  return (
    <div className="wrap">
      <div className="sec-head" style={{ marginTop: 44 }}>
        <span className="refdes">0x404</span>
        <h1>PAGE_FAULT</h1>
      </div>
      <Window title="kbun@unsw: ~/404" console>
        <span className="term-line" style={{ overflowWrap: 'anywhere' }}>
          <span className="prompt">&gt; </span>cd {pathname}
        </span>
        <span className="term-line" style={{ color: 'var(--ink-dim)' }}>
          No such page. This address isn&apos;t mapped to anything.
        </span>
        <div className="hero-actions">
          <Link className="btn" to="/">GO HOME</Link>
          <Link className="btn alt" to="/projects">VIEW PROJECTS</Link>
        </div>
      </Window>
    </div>
  )
}
