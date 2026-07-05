import { useMemo } from 'react'
import { motion } from 'framer-motion'

function rand(seed) {
  const x = Math.sin(seed * 127.1) * 43758.5453
  return x - Math.floor(x)
}

// Floating fireflies / warm embers drifting across the lower scene.
export default function Fireflies({ count = 16 }) {
  const flies = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: rand(i + 3) * 100,
        top: 45 + rand(i + 9) * 45,
        size: rand(i + 12) < 0.7 ? 2 : 3,
        dur: 5 + rand(i + 15) * 6,
        delay: rand(i + 21) * 5,
        drift: 20 + rand(i + 27) * 40,
        rise: 20 + rand(i + 33) * 50,
        ember: rand(i + 40) > 0.5,
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {flies.map((f, i) => (
        <motion.span
          key={i}
          className="pixelated absolute"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            background: f.ember ? '#ff9a3c' : '#ffe27a',
            boxShadow: `0 0 6px 1px ${f.ember ? '#ff7a1c' : '#ffe27a'}`,
          }}
          animate={{
            x: [0, f.drift, -f.drift * 0.5, 0],
            y: [0, -f.rise, -f.rise * 0.4, 0],
            opacity: [0, 1, 0.6, 0],
          }}
          transition={{
            duration: f.dur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: f.delay,
          }}
        />
      ))}
    </div>
  )
}
