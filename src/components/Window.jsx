import { useState } from 'react'
import { useWindows } from './WindowContext'

export default function Window({ title, console: isConsole, className = '', children }) {
  const [min, setMin] = useState(false)
  const [max, setMax] = useState(false)
  const { closed, close } = useWindows()
  if (closed.includes(title)) return null
  const cls = `win${isConsole ? ' console' : ''}${min ? ' minimized' : ''}${max ? ' maximized' : ''} ${className}`
  return (
    <section className={cls}>
      <div className="win-title">
        <span className="dot" aria-hidden="true"></span>
        {title}
        <span className="controls">
          <button aria-label={min ? 'Restore window' : 'Minimize window'}
            onClick={() => setMin(m => !m)}>_</button>
          <button aria-label={max ? 'Restore window size' : 'Maximize window'}
            onClick={() => setMax(m => !m)}>□</button>
          <button aria-label="Close window" onClick={() => close(title)}>×</button>
        </span>
      </div>
      <div className="win-body">{children}</div>
    </section>
  )
}
