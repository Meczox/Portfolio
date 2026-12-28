import { NavLink, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

const links = [
  { to: '/', label: 'HOME' },
  { to: '/projects', label: 'PROJECTS' },
  { to: '/experience', label: 'EXPERIENCE' },
  { to: '/contact', label: 'CONTACT' },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <nav className="navbar" aria-label="Main">
      <div className="bar">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/assets/favicon.png" alt="" aria-hidden="true" />
          KBUN.SYS
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(o => !o)}
        >
          {open ? '[x] CLOSE' : '[≡] MENU'}
        </button>
        <div id="nav-links" className={`nav-links${open ? ' open' : ''}`}>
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
