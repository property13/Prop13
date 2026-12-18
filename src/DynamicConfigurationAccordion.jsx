import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './DynamicConfigurationAccordion.css'

const ease = [.22, .72, .18, 1]
const glide = .36

export default function DynamicConfigurationAccordion({ configurations, children }) {
  const id = useId()
  const reduced = useReducedMotion()
  const rail = useRef(null)
  const [active, setActive] = useState(0)
  const requested = useRef(0)
  const [phase, setPhase] = useState('open')
  const current = configurations[active]

  // Only the latest selection is committed after the old panel has left.
  // Retargeting during a glide restarts its settle time, never the exit.
  function choose(index) {
    requested.current = index
    if (reduced || phase === 'glide') {
      setActive(index)
      setPhase(reduced ? 'open' : 'glide')
    } else if (index !== active) {
      setPhase('exit')
    }
  }

  useEffect(() => {
    if (phase !== 'glide') return
    const timer = setTimeout(() => setPhase('open'), glide * 1000)
    return () => clearTimeout(timer)
  }, [phase, active])

  useEffect(() => {
    const row = rail.current
    const tab = row.children[active]
    if (row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: tab.offsetLeft + (tab.offsetWidth - row.clientWidth) / 2,
        behavior: reduced ? 'instant' : 'smooth' })
    }
  }, [active, reduced])

  function handleKey(event, index) {
    const count = configurations.length
    const next = { ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count,
      Home: 0, End: count - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    rail.current.children[next].focus({ preventScroll: true })
    choose(next)
  }

  return <section className="config-accordion" aria-label="Configuration">
    <motion.div className="config-rail" ref={rail} layoutScroll>
      {configurations.map(({ name }, i) =>
        <motion.button key={name} type="button" id={id + '-' + i}
          aria-expanded={active === i} aria-controls={id} onClick={() => choose(i)}
          onKeyDown={event => handleKey(event, i)}
          layout={!reduced} transition={{ layout: { duration: glide, ease } }}>
          <motion.span layout={reduced ? false : 'position'} transition={{ layout: { duration: glide, ease } }}>
            {name}
          </motion.span>
        </motion.button>)}
    </motion.div>
    <div className="config-window" id={id} role="region" aria-labelledby={id + '-' + active}
      aria-busy={phase !== 'open'} inert={phase !== 'open'}>
      <motion.div className="config-panel" key={current.name}
        initial={reduced ? false : 'hidden'} animate={phase === 'open' ? 'open' : 'hidden'}
        variants={{
          hidden: { y: '100%', opacity: 0, transition: { duration: reduced ? 0 : .25, ease: [.55,0,.9,.5] } },
          open: { y: 0, opacity: 1, transition: { duration: reduced ? 0 : .48, ease } },
        }}
        onAnimationComplete={state => {
          if (state === 'hidden' && phase === 'exit') {
            setActive(requested.current)
            setPhase('glide')
          }
        }}>
        {children(current)}
      </motion.div>
    </div>
  </section>
}
