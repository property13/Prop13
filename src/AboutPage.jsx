import { useLayoutEffect, useRef, useState } from 'react'
import './AboutPage.css'
import { scrollPageTo } from './smoothScroll'

const types = [
  ['Villas', '/media-optimized/emaar-marbella-cover-480-cd21462ea43b.webp', '/media-optimized/sobha-international-city-cover-480-8478dd66460c.webp'],
  ['Apartments', '/media-optimized/birla-navya-avik-phase-1-cover-480-68e217dad150.webp', '/about/birla-navya-anaika.jpg'],
  ['Plots', '/media-optimized/anant-raj-the-estate-plots-cover-480-7ee9c2f533fe.webp', '/media-optimized/m2k-olive-greens-cover-480-b0f9d6f38015.webp'],
  ['Commercial', '/media-optimized/m3m-65th-avenue-cover-480-bfd18fbf0e21.webp', '/about/smartworld-orchard-street.jpg'],
  ['Builder floor', '/media-optimized/ireo-victory-valley-cover-480-fbb37e650c19.webp', '/media-optimized/m3m-merlin-cover-480-a32d5b515863.webp'],
]
const photos = types.flatMap(([, left, right]) => [left, right])
const categoryIds = {
  Villas: 'villas', Apartments: 'high-rise', Plots: 'plots',
  Commercial: 'commercial', 'Builder floor': 'builder-floor',
}


// Horizontal position, width, starting height and travel in viewport units.
const frames = [
  [6,8,64,112,'balcony'], [24,7,97,126,'villa'],
  [3,9,104,98,'palms'], [43,14,106,133,'office'],
  [76,8,50,118,'skyline'], [90,8,88,115,'rooftop'],
  [68,10,128,123,'blazer'], [58,7,101,150,'desert'],
  [5,11,161,110,'sunroof'], [84,11,172,115,'cabin'],
]
const clamp = value => Math.max(0, Math.min(1, value))

export default function AboutPage({ reduced, children, onCategory }) {
  const experience = useRef(null)
  const categories = useRef(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const story = experience.current
    const track = categories.current
    const pictures = story.querySelectorAll('img')
    const heading = story.querySelector('h2')
    const header = document.querySelector('.pg-about-header')
    let frame
    function update() {
      frame = 0
      const rect = story.getBoundingClientRect()
      const height = story.firstElementChild.offsetHeight
      const top = track.getBoundingClientRect().top
      const distance = track.offsetHeight - track.firstElementChild.offsetHeight
      const remaining = reduced ? 0 : clamp(top / height)
      const curve = Math.sin(Math.PI * remaining)
      // Switch while both headings are still in view.
      const light = top <= height * .62
      story.parentElement.classList.toggle('ab-light', light)
      header?.classList.toggle('on-ivory', light)
      if (!reduced && rect.top <= height && rect.bottom > 0) {
        const t = clamp(-rect.top / (rect.height - height))
        const rise = clamp(t / .48)
        heading.style.transform = `translate3d(0,${height * .31 * (1 - rise) ** 1.35}px,0)`
        pictures.forEach((image, i) => {
          const [left, , start, travel, name] = frames[i]
          let y = (start - travel * t) * height / 100
          let angle = 0
          if (name === 'sunroof' || name === 'cabin') {
            // Keep the final pair inside the panel during the transition.
            const target = height * .95 - image.offsetHeight
            y += curve * (target - y)
            angle = (left < 50 ? -5 : 5) * curve
          }
          image.style.transform = `translate3d(0,${y}px,0) rotate(${angle}deg)`
        })
      }
      setActive(Math.min(types.length - 1, Math.floor(clamp(-top / distance) * types.length)))
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      header?.classList.remove('on-ivory')
      heading.style.removeProperty('transform')
      pictures.forEach(image => image.style.removeProperty('transform'))
    }
  }, [reduced])

  return <main className="about-page">
    <section className="ab-intro">
      <small>About us</small>
      <h1 aria-label="Property Gallery">
        {['Property', 'Gallery'].map((word, w) => <span key={word} aria-hidden="true">
          {[...word].map((letter, i) => <b key={i} style={{ animationDelay: (i + w * 8) * 65 + 'ms' }}>{letter}</b>)}
        </span>)}
      </h1>
      <button onClick={() => scrollPageTo(experience.current, reduced)}>
        Scroll down
        <svg width="24" height="56" viewBox="0 0 24 56" aria-hidden="true">
          <path d="M12 0v54m-10-11 10 11 10-11" fill="none" stroke="currentColor"/>
        </svg>
      </button>
    </section>
    <section ref={experience} className="ab-story">
      <div className="ab-panel">
        {frames.map(([left, width, , , name]) => <img key={name} alt="" loading="lazy"
          className={name === 'office' ? 'ab-behind' : name === 'desert' ? 'ab-crossing' : ['sunroof','cabin'].includes(name) ? 'ab-float' : undefined}
          style={{ left: left + '%', width: width + '%' }} src={`/about/hsg/reels/${name}.jpg`} />)}
        <h2>25 Years<em>in Real Estate</em></h2>
      </div>
    </section>
    <div className="ab-backdrop" aria-hidden="true">
      <svg viewBox="0 0 1000 180" focusable="false">
        <text x="500" y="130" textAnchor="middle" textLength="1080" lengthAdjust="spacingAndGlyphs">PROPERTY GALLERY</text>
      </svg>
    </div>
    <section ref={categories} className="ab-types">
      <div className="ab-panel">
        <small>Property types</small>
        {[0,1].map(side => <div key={side} className={'ab-photo ab-side' + side}>
          {types.map(([label], i) => <img key={label} alt="" loading="lazy"
            src={photos[i * 2 + side]} className={i <= active ? 'revealed' : ''}/>)}
        </div>)}
        <ul>{types.map(([label], i) => (
          <li key={label} aria-current={i === active ? 'step' : undefined}>
            <a href={'/projects/category/' + categoryIds[label]} onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
              event.preventDefault()
              onCategory(categoryIds[label])
            }}>{label}</a>
          </li>
        ))}</ul>
      </div>
    </section>
    {children}
  </main>
}

