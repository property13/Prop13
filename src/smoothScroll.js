import Lenis from 'lenis'
import { frame, cancelFrame } from 'framer-motion'

const nativeScrollAreas = [
  'dialog', 'select', '.pg-mobile-menu', '.pg-search-results', '.pg-filter-rail', '.pg-filter-options',
  '.config-rail', '.kw-strip', '.kw nav', '.plan-stage',
].join(', ')
const pageScrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])
let engine

export function cancelScrollMomentum() {
  if (engine?.isScrolling === 'smooth') engine.scrollTo(window.scrollY, { immediate: true })
}

export function startSmoothScroll() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const tick = ({ timestamp }) => engine?.raf(timestamp)
  const configure = () => {
    cancelFrame(tick)
    engine?.destroy()
    engine = motion.matches ? null : new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.085,
      wheelMultiplier: 1,
      stopInertiaOnNavigate: true,
      prevent: node => node.matches(nativeScrollAreas),
      virtualScroll: ({ deltaX, deltaY, event }) => {
        if (event.type !== 'wheel') return true
        if (event.ctrlKey || event.shiftKey || Math.abs(deltaX) >= Math.abs(deltaY)) return false
        const remaining = engine.targetScroll - window.scrollY
        if (Math.abs(remaining) > 1 && Math.sign(deltaY) !== Math.sign(remaining) &&
            !event.composedPath().some(node => node instanceof HTMLElement && node.matches(nativeScrollAreas))) {
          cancelScrollMomentum()
        }
        return true
      },
    })
    if (engine) frame.read(tick, true)
  }
  const onKeyDown = event => {
    if (event.defaultPrevented || !pageScrollKeys.has(event.key) || event.target.closest?.(
      'input, textarea, button, select, [contenteditable], dialog, .pg-mobile-menu',
    )) return
    cancelScrollMomentum()
  }
  configure()
  motion.addEventListener('change', configure)
  window.addEventListener('hashchange', cancelScrollMomentum)
  window.addEventListener('keydown', onKeyDown)
  return () => {
    cancelFrame(tick)
    motion.removeEventListener('change', configure)
    window.removeEventListener('hashchange', cancelScrollMomentum)
    window.removeEventListener('keydown', onKeyDown)
    engine?.destroy()
    engine = null
  }
}

export function scrollPageTo(target, immediate = false) {
  if (target == null) return
  if (engine) {
    if (immediate) {
      cancelScrollMomentum()
      engine.resize()
    }
    engine.scrollTo(target, { immediate })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'instant' })
  } else {
    target.scrollIntoView({ behavior: 'instant' })
  }
}
