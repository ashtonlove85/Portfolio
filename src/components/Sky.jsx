import { useMemo } from 'react'
import { motion } from 'framer-motion'

// Deterministic pseudo-random so stars don't reshuffle every render.
function seeded(n) {
  const x = Math.sin(n * 999.13) * 43758.5453
  return x - Math.floor(x)
}

function Stars({ count = 70 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: seeded(i + 1) * 100,
        top: seeded(i + 51) * 62, // keep stars in upper ~2/3
        size: seeded(i + 101) < 0.85 ? 2 : 3,
        delay: seeded(i + 151) * 3,
        bright: seeded(i + 201) > 0.6,
      })),
    [count],
  )

  return (
    <div className="absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="pixelated absolute animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            background: s.bright ? '#fff7e0' : '#c8d0ff',
            boxShadow: s.bright ? '0 0 4px #fff7e0' : 'none',
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

// Faint distant rooftops silhouette that sits just above the stalls.
function Rooftops() {
  const roofs = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        w: 40 + seeded(i + 7) * 70,
        h: 30 + seeded(i + 17) * 90,
      })),
    [],
  )
  return (
    <div className="absolute bottom-0 left-0 flex w-[140%] items-end -translate-x-[8%] opacity-70">
      {roofs.map((r, i) => (
        <div
          key={i}
          className="pixelated shrink-0"
          style={{
            width: r.w,
            height: r.h,
            background: '#0e1330',
            borderTop: '3px solid #171d40',
            marginRight: -1,
            clipPath:
              i % 3 === 0
                ? 'polygon(0 30%, 50% 0, 100% 30%, 100% 100%, 0 100%)'
                : 'none',
          }}
        />
      ))}
    </div>
  )
}

export default function Sky() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Gradient night sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #070a1c 0%, #0b1026 35%, #141a3a 70%, #1b1330 100%)',
        }}
      />

      {/* Moon with pixel glow */}
      <motion.div
        className="pixelated absolute"
        style={{
          right: '12%',
          top: '12%',
          width: 46,
          height: 46,
          background: '#fdf3c9',
          boxShadow:
            '0 0 30px 8px rgba(253,243,201,0.25), inset -10px -6px 0 0 #e9dca6',
        }}
        animate={{ opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* craters */}
        <span className="absolute" style={{ left: 10, top: 12, width: 6, height: 6, background: '#e4d59a' }} />
        <span className="absolute" style={{ left: 24, top: 26, width: 8, height: 8, background: '#e4d59a' }} />
      </motion.div>

      <Stars />
      <Rooftops />
    </div>
  )
}
