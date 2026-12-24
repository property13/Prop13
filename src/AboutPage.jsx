import { useLayoutEffect, useRef, useState } from 'react'
import './AboutPage.css'

const types = [
  ['Villas', '/media-optimized/emaar-marbella-cover-480-cd21462ea43b.webp', '/media-optimized/sobha-international-city-cover-480-8478dd66460c.webp'],
  ['Apartments', '/media-optimized/birla-navya-avik-phase-1-cover-480-68e217dad150.webp', '/media-optimized/birla-navya-anaika-cover-480-3362b46588f9.webp'],
  ['Plots', '/media-optimized/anant-raj-the-estate-plots-cover-480-7ee9c2f533fe.webp', '/media-optimized/m2k-olive-greens-cover-480-b0f9d6f38015.webp'],
  ['Commercial', '/media-optimized/m3m-65th-avenue-cover-480-bfd18fbf0e21.webp', '/media-optimized/smartworld-orchard-street-cover-480-c8e6c3df7bce.webp'],
  ['Builder floor', '/media-optimized/ireo-victory-valley-cover-480-fbb37e650c19.webp', '/media-optimized/m3m-merlin-cover-480-a32d5b515863.webp'],
]
const photos = types.flatMap(([, left, right]) => [left, right])

// Horizontal position, width, starting height and travel in viewport units.
const frames = [
  [5,10,16,124], [19,10,48,156], [4,13,105,94], [17,12,151,112],
  [84,10,24,135], [70,11,55,110], [83,13,103,91], [69,10,176,125],
]
const clamp = value => Math.max(0, Math.min(1, value))

export default function AboutPage({ reduced }) {
  const experience = useRef(null)
  const categories = useRef(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const story = experience.current
    const track = categories.current
    const pictures = story.querySelectorAll('img')
    const header = document.querySelector('.pg-about-header')
    let frame
    function update() {
      frame = 0
      const rect = story.getBoundingClientRect()
      const height = story.firstElementChild.offsetHeight
      const top = track.getBoundingClientRect().top
      const distance = track.offsetHeight - track.firstElementChild.offsetHeight
      header?.classList.toggle('on-ivory', top <= 44 && top + distance + height > 44)
      if (!reduced && rect.top < height && rect.bottom > 0) {
        const t = clamp(-rect.top / (rect.height - height))
        pictures.forEach((image, i) => {
          const [, , start, travel] = frames[i]
          image.style.transform = 'translate3d(0,' + ((start - travel * t) * height / 100) + 'px,0)'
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
      <button onClick={() => experience.current.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })}>
        Scroll down
        <svg width="24" height="56" viewBox="0 0 24 56" aria-hidden="true">
          <path d="M12 0v54m-10-11 10 11 10-11" fill="none" stroke="currentColor"/>
        </svg>
      </button>
    </section>
    <section ref={experience} className="ab-story">
      <div className="ab-panel">
        <small>Property Gallery</small>
        {frames.map(([left, width], i) => <img key={i} alt="" loading="lazy"
          style={{ left: left + '%', width: width + '%' }} src={photos[[8,0,3,9,1,2,6,4][i]]} />)}
        <h2>25 Years<em>in Real Estate</em></h2>
      </div>
    </section>
    <section ref={categories} className="ab-types">
      <div className="ab-panel">
        <small>Property types</small>
        {[0,1].map(side => <div key={side} className={'ab-photo ab-side' + side}>
          {types.map(([label], i) => <img key={label} alt="" loading="lazy"
            src={photos[i * 2 + side]} className={i <= active ? 'revealed' : ''}/>)}
        </div>)}
        <ul>{types.map(([label], i) => <li key={label} aria-current={i === active ? 'step' : undefined}>{label}</li>)}</ul>
        <small>0{active + 1}  /  05</small>
      </div>
    </section>
  </main>
}

