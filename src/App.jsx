import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import NavBar from './components/NavBar'
import Taskbar from './components/Taskbar'
import { WindowProvider } from './components/WindowContext'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const titles = {
  '/': 'Kongmony Bun — Computer Engineer',
  '/projects': 'Projects — Kongmony Bun',
  '/experience': 'Experience — Kongmony Bun',
  '/contact': 'Contact — Kongmony Bun',
}

function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const path = pathname.replace(/\/+$/, '') || '/'
    document.title = titles[path] ?? 'Page not found — Kongmony Bun'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <WindowProvider>
      <a className="skip-link" href="#main">SKIP TO CONTENT</a>
      <RouteEffects />
      <NavBar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Taskbar />
    </WindowProvider>
  )
}
