import { motion } from 'framer-motion'
import { lettering, strokes } from './logoPaths'
import './LogoAnimation.css'

export default function LogoAnimation({ play = true, style, viewBox = '0 0 860 300' }) {
  return (
    <motion.svg viewBox={viewBox} fillRule="evenodd" role="img" aria-label="Property Gallery"
      className={play ? 'pg-mark-playing' : undefined} style={style}>
      <g className="pg-slide" fill="#fff" transform="translate(49 0)"
        style={{ '--sequence': 'pg-header-monogram-slide' }}>
        {play && strokes.slice(0, -1).map((path, i) => (
          <path key={i} className="pg-stroke" d={path}
            style={{ '--start': (i + 2) * 1000 / 30 + 'ms' }} />
        ))}
        <path className="pg-finished" d={strokes[strokes.length - 1]} />
      </g>
      <g fill="#ebebeb">
        {lettering.map(([x, y, path], i) => (
          <path key={i} className="pg-letter" transform={`translate(${x} ${y})`}
            d={path} style={{ '--sequence': 'pg-glyph-' + i }} />
        ))}
      </g>
    </motion.svg>
  )
}
