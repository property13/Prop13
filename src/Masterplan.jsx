import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cancelScrollMomentum } from './smoothScroll'
import './Masterplan.css'

const initial = { x: 0, y: 0, scale: 1 }
const clamp = (n, limit) => Math.max(-limit, Math.min(limit, n))

function gesture(points) {
  const [a, b = a] = points.values()
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) }
}

function PlanView({ image, onToggle, expanded }) {
  const stage = useRef(null)
  const points = useRef(new Map())
  const [view, setView] = useState(initial)

  // Keep the point beneath the cursor or pinch midpoint in place during zoom.
  function transform(factor, from, to = from) {
    const bounds = stage.current.getBoundingClientRect()
    const cx = bounds.left + bounds.width / 2
    const cy = bounds.top + bounds.height / 2
    setView(old => {
      const scale = Math.min(8, Math.max(1, old.scale * factor))
      const ratio = scale / old.scale
      const x = (to?.x ?? cx) - cx - ((from?.x ?? cx) - cx - old.x) * ratio
      const y = (to?.y ?? cy) - cy - ((from?.y ?? cy) - cy - old.y) * ratio
      return { scale, x: clamp(x, bounds.width * (scale - 1) / 2), y: clamp(y, bounds.height * (scale - 1) / 2) }
    })
  }

  useEffect(() => {
    const el = stage.current
    function wheel(event) {
      event.preventDefault()
      transform(Math.exp(-event.deltaY * .002), event)
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [])

  function move(event) {
    const active = points.current
    if (!active.has(event.pointerId)) return
    const before = gesture(active)
    active.set(event.pointerId, { x: event.clientX, y: event.clientY })
    const after = gesture(active)
    transform(before.distance ? after.distance / before.distance : 1, before, after)
  }

  return <div className="plan-view">
    <div ref={stage} className="plan-stage"
      onPointerDown={event => {
        event.currentTarget.setPointerCapture(event.pointerId)
        points.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
      }}
      onPointerMove={move} onLostPointerCapture={event => points.current.delete(event.pointerId)}>
      <img draggable={false} alt="M2K Olive Greens masterplan" src={image}
        style={{ transform: 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.scale + ')' }} />
    </div>
    <div className="plan-tools">
      <button aria-label="Zoom out" onClick={() => transform(1 / 1.4)}>−</button>
      <output>{Math.round(view.scale * 100)}%</output>
      <button aria-label="Zoom in" onClick={() => transform(1.4)}>+</button>
      <button onClick={() => setView(initial)}>Reset</button>
      <button onClick={onToggle}>{expanded ? 'Close' : 'Full screen'}</button>
    </div>
  </div>
}

export default function Masterplan({ image }) {
  const dialog = useRef(null)
  return <>
    <PlanView image={image} onToggle={() => { cancelScrollMomentum(); dialog.current.showModal() }} />
    {createPortal(<dialog className="plan-dialog" aria-label="Full screen masterplan" ref={dialog}>
      <PlanView image={image} expanded onToggle={() => dialog.current.close()} />
    </dialog>, document.body)}
  </>
}
