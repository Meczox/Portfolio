import { useState } from 'react'
import { useWindows } from './WindowContext'
import { useInView } from './hooks'

export default function Window({ title, console: isConsole, className = '', children }) {
  const [min, setMin] = useState(false)
  const [max, setMax] = useState(false)
  const { closed, close } = useWindows()
  if (closed.includes(title)) return null
  const toggleMin = () => setMin(m => !m)
  return (
    <WindowFrame className={[
      'win', isConsole && 'console', min && 'minimized', max && 'maximized', className,
    ].filter(Boolean).join(' ')}>
      <div className="win-title" onDoubleClick={e => { if (!e.target.closest('button')) toggleMin() }}>
        <span className="dot" aria-hidden="true"></span>
        <span className="win-name">{title}</span>
        <span className="controls">
          <button className="c-min" aria-expanded={!min}
            aria-label={`${min ? 'Restore' : 'Minimize'} ${title}`} onClick={toggleMin} />
          <button className="c-max" aria-pressed={max}
            aria-label={`${max ? 'Shrink' : 'Maximize'} ${title}`}
            onClick={() => { setMax(m => !m); setMin(false) }} />
          <button className="c-close" aria-label={`Close ${title}`} onClick={() => close(title)} />
        </span>
      </div>
      <div className="win-body">{children}</div>
    </WindowFrame>
  )
}

// Separate component so the reveal starts again when a closed window is restored.
function WindowFrame({ className, children }) {
  const [ref, seen] = useInView(0.05)
  return <section ref={ref} className={`${className} ${seen ? 'revealed' : 'pre-reveal'}`}>{children}</section>
}
