import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './hooks'

const FRAME_W = 104      // width of one frame in walk_strip.png
const STEP = 26          // px travelled per frame, matched to the stride so feet don't slide
const SPEED = 105        // px per second
const PAUSE = 1500       // ms facing the viewer at each end

/* Walks to one end, stops and faces you, then turns around and walks back. */
export default function Walker() {
  const stage = useRef(null)
  const mover = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = mover.current
    const sprite = el.firstChild
    let x = 0, dir = 1, dist = 0, pause = 700, last = 0, raf = 0

    const tick = now => {
      const dt = Math.min(now - (last || now), 60)
      last = now
      const end = Math.max(0, stage.current.clientWidth - FRAME_W)
      if (pause > 0) {
        pause -= dt
        if (pause <= 0) {
          dir = x >= end ? -1 : 1
          el.classList.remove('idle')
        }
      } else {
        const d = (SPEED * dt) / 1000
        dist += d
        x += d * dir
        if (x <= 0 || x >= end) {
          x = Math.min(Math.max(x, 0), end)
          pause = PAUSE
          el.classList.add('idle')
        }
        sprite.style.backgroundPositionX = `${-FRAME_W * (Math.floor(dist / STEP) % 4)}px`
      }
      el.style.transform = `translateX(${Math.round(x)}px)`
      sprite.style.transform = `scaleX(${dir})`
      raf = requestAnimationFrame(tick)
    }

    // only burn frames while the stage is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      last = 0
      if (e.isIntersecting) raf = requestAnimationFrame(tick)
    })
    io.observe(stage.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="walk-stage" ref={stage} role="img"
      aria-label="Pixel-art Kongmony in a red coat pacing around a workbench">
      <img className="prop plant" src="/assets/misc_plant.png" alt="" />
      <img className="prop solder" src="/assets/misc_solder.png" alt="" />
      <div className="walker idle" ref={mover}>
        <div className="walk-sprite"></div>
        <img className="idle-sprite" src="/assets/avatar.png" alt="" />
      </div>
    </div>
  )
}
