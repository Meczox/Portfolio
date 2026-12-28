import { useWindows } from './WindowContext'

export default function Taskbar() {
  const { closed, restore } = useWindows()
  if (!closed.length) return null
  return (
    <>
      <div className="taskbar-space" aria-hidden="true"></div>
      <div className="taskbar" role="toolbar" aria-label="Closed windows, select one to restore it">
        <span className="tb-label">CLOSED:</span>
        {closed.map(t => (
          <button key={t} onClick={() => restore(t)}>[ {t} ]</button>
        ))}
      </div>
    </>
  )
}
