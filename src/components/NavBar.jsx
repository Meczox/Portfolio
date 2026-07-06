import { NavLink, Link } from 'react-router-dom'
import { useState } from 'react'

const links = [
  { to: '/', label: 'HOME' },
  { to: '/projects', label: 'PROJECTS' },
  { to: '/experience', label: 'EXPERIENCE' },
  { to: '/contact', label: 'CONTACT' },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="navbar">
      <div className="bar">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/assets/chip_fpga.png" alt="" aria-hidden="true" />
          KBUN.SYS
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen(o => !o)}
        >
          {open ? '[x] CLOSE' : '[≡] MENU'}
        </button>
        <div className={`nav-links${open ? ' open' : ''}`}>
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
