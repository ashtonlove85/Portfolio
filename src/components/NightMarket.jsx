import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Sky from './Sky.jsx'
import Fireflies from './Fireflies.jsx'
import Lantern from './Lantern.jsx'
import Stall from './Stall.jsx'
import { Passersby } from './Shoppers.jsx'
import { stalls } from '../data/stalls'

const LANTERN_COLORS = ['#ff6b4a', '#ffb347', '#ff5d73', '#ffd27d', '#ff8c42', '#ffb347', '#ff6b4a']

export default function NightMarket({ onOpen }) {
  const sceneRef = useRef(null)

  // Normalized pointer position (-0.5 .. 0.5), springed for smooth parallax.
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })

  const handlePointerMove = (e) => {
    const r = sceneRef.current?.getBoundingClientRect()
    if (!r) return
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    px.set(0)
    py.set(0)
  }

  // Layered parallax — far layers move least.
  const skyX = useTransform(px, [-0.5, 0.5], [12, -12])
  const skyY = useTransform(py, [-0.5, 0.5], [6, -6])
  const lanternX = useTransform(px, [-0.5, 0.5], [26, -26])
  const stallsX = useTransform(px, [-0.5, 0.5], [40, -40])
  const groundX = useTransform(px, [-0.5, 0.5], [30, -30])

  return (
    <div
      ref={sceneRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className="relative h-full w-full overflow-hidden"
    >
      {/* ---- Sky (slowest) ---- */}
      <motion.div className="absolute inset-0" style={{ x: skyX, y: skyY, scale: 1.08 }}>
        <Sky />
      </motion.div>

      {/* ---- Header / title ---- */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex items-start justify-between p-4 sm:p-6">
        <div>
          <h1
            className="font-pixel text-lg text-parchment-100 sm:text-2xl"
            style={{ textShadow: '0 0 18px rgba(255,179,71,0.5), 3px 3px 0 #1c1108' }}
          >
            ASHTON LOVE
          </h1>
          <p
            className="mt-2 font-pixel text-[9px] tracking-[0.4em] text-ember-500 sm:text-[11px]"
            style={{ textShadow: '0 0 12px rgba(255,140,66,0.6)' }}
          >
            PORTFOLIO
          </p>
          <p className="mt-2 font-body text-lg text-parchment-200/80">
            wander the stalls — hover, then click to explore
          </p>
        </div>
      </div>

      {/* ---- Lantern strand (medium) ---- */}
      <motion.div
        className="pointer-events-none absolute left-0 right-0 top-[20%] z-10"
        style={{ x: lanternX }}
      >
        <div
          className="relative flex min-w-full items-start justify-around px-6"
          style={{ borderTop: '2px solid rgba(58,36,22,0.6)' }}
        >
          {LANTERN_COLORS.map((c, i) => (
            <Lantern key={i} color={c} size={i % 2 === 0 ? 30 : 24} cordLength={20 + (i % 3) * 14} delay={i * 0.3} />
          ))}
        </div>
      </motion.div>

      {/* ---- Stalls rail (foreground, horizontally scrollable) ---- */}
      <motion.div
        className="absolute bottom-[64px] left-0 right-0 z-20"
        style={{ x: stallsX }}
      >
        <div className="market-rail flex items-end overflow-x-auto overflow-y-visible px-4 pb-2 pt-4 sm:justify-center sm:px-8">
          <div className="flex items-end gap-1 sm:gap-2">
            {stalls.map((stall, i) => (
              <Stall key={stall.id} stall={stall} index={i} onOpen={onOpen} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ---- Ground / cobblestone road ---- */}
      <motion.div className="absolute bottom-0 left-0 right-0 z-10" style={{ x: groundX }}>
        {/* dirt base */}
        <div
          className="pixelated h-16 w-[120%] -translate-x-[8%]"
          style={{
            background: 'linear-gradient(180deg,#3a2a1a 0%,#2a1d10 60%,#1c1108 100%)',
          }}
        >
          {/* cobblestone row */}
          <div
            className="h-4 w-full"
            style={{
              background:
                'repeating-linear-gradient(90deg,#4a3620 0 22px,#3a2a1a 22px 24px)',
              boxShadow: 'inset 0 3px 0 rgba(0,0,0,0.35)',
            }}
          />
          {/* warm ground reflection of the stalls */}
          <div
            className="h-2 w-full"
            style={{ background: 'linear-gradient(180deg, rgba(255,179,71,0.18), transparent)' }}
          />
        </div>
      </motion.div>

      {/* ---- Passers-by wandering the road (come and go) ---- */}
      <Passersby count={5} />

      {/* ---- Fireflies / embers (topmost ambient) ---- */}
      <div className="pointer-events-none absolute inset-0 z-30">
        <Fireflies />
      </div>

      {/* Mobile scroll hint */}
      <div className="pointer-events-none absolute bottom-1 left-1/2 z-40 -translate-x-1/2 font-body text-base text-parchment-200/60 sm:hidden">
        ‹ swipe the market ›
      </div>
    </div>
  )
}
