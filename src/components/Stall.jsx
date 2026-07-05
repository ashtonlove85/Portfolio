import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion'
import { getAccent } from '../data/accents'
import StallCrowd, { Shopper, randomLook } from './Shoppers.jsx'

// A single market stall: awning + sign + counter + wares, fully interactive.
export default function Stall({ stall, index, onOpen }) {
  const [active, setActive] = useState(false)
  const a = getAccent(stall.accent)

  // A shopkeeper working behind the counter (stable per stall, apron-accented).
  const workerLook = useMemo(() => ({ ...randomLook(), lantern: null, scale: 0.98 }), [])

  // One-time "hello" hop on first load, staggered across the row, so visitors
  // notice the stalls are interactive.
  const intro = useAnimationControls()
  useEffect(() => {
    let cancelled = false
    const t = setTimeout(() => {
      if (!cancelled) intro.start({ y: [0, -16, 0] })
    }, 650 + index * 140)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const activate = () => setActive(true)
  const deactivate = () => setActive(false)

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpen(stall)
    }
  }

  return (
    <motion.div
      className="relative flex shrink-0 flex-col items-center justify-end px-2 sm:px-2"
      style={{ zoom: 1.18 }}
      animate={intro}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* ---- Hover / focus tooltip sign ---- */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="pointer-events-none absolute -top-2 z-30 flex flex-col items-center"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <div
              className="whitespace-nowrap border-2 px-3 py-2 font-pixel text-[9px] text-parchment-100"
              style={{
                background: '#2c1a0e',
                borderColor: a.sign,
                boxShadow: `0 0 14px ${a.glow}88, 4px 4px 0 rgba(0,0,0,0.4)`,
              }}
            >
              {stall.tagline}
            </div>
            <div
              className="h-2 w-2 rotate-45 border-b-2 border-r-2"
              style={{ background: '#2c1a0e', borderColor: a.sign, marginTop: -5 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- The stall itself ---- */}
      <motion.button
        type="button"
        onClick={() => onOpen(stall)}
        onKeyDown={handleKey}
        onPointerEnter={activate}
        onPointerLeave={deactivate}
        onFocus={activate}
        onBlur={deactivate}
        aria-label={`${stall.title} — ${stall.tagline}`}
        className="focus-pixel group relative flex w-[178px] cursor-pointer flex-col items-center outline-none sm:w-[204px]"
        animate={{ scale: active ? 1.06 : 1, y: active ? -4 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        style={{ transformOrigin: 'bottom center' }}
      >
        {/* Warm glow pool behind the stall */}
        <div
          className="pointer-events-none absolute -z-10 rounded-full blur-2xl transition-opacity duration-300"
          style={{
            bottom: 8,
            width: 214,
            height: 182,
            background: `radial-gradient(circle, ${a.glow} 0%, transparent 68%)`,
            opacity: active ? 0.75 : 0.4,
          }}
        />

        {/* Fluttering pennant flag */}
        <motion.div
          className="pixelated mb-[-2px] h-4 w-6 self-start"
          style={{
            marginLeft: 18,
            background: a.sign,
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 70%, 0 100%)',
            transformOrigin: 'left center',
          }}
          animate={{ scaleX: [1, 0.82, 1], skewY: [0, -6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
        />
        {/* flag pole */}
        <div className="mb-[-1px] h-3 w-[3px] self-start" style={{ marginLeft: 18, background: '#2c1a0e' }} />

        {/* Awning roof — striped, scalloped hem */}
        <div className="relative w-full" style={{ height: 54 }}>
          <div
            className="pixelated absolute inset-x-0 top-0"
            style={{
              height: 40,
              clipPath: 'polygon(6% 0, 94% 0, 100% 100%, 0 100%)',
              background: `repeating-linear-gradient(90deg, ${a.stripe} 0 14px, ${a.dark} 14px 28px)`,
              boxShadow: `inset 0 -4px 0 rgba(0,0,0,0.25)`,
            }}
          />
          {/* scalloped hem */}
          <div
            className="pixelated absolute inset-x-0"
            style={{
              top: 36,
              height: 16,
              background: a.dark,
              WebkitMaskImage:
                'radial-gradient(circle at 9px 0, #000 7px, transparent 8px)',
              WebkitMaskSize: '18px 16px',
              WebkitMaskRepeat: 'repeat-x',
              maskImage: 'radial-gradient(circle at 9px 0, #000 7px, transparent 8px)',
              maskSize: '18px 16px',
              maskRepeat: 'repeat-x',
            }}
          />
        </div>

        {/* Floating, glowing sign board with the category title */}
        <motion.div
          className="relative z-10 -mt-3 mb-1 flex flex-col items-center"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.25 }}
        >
          {/* soft backlight halo */}
          <div
            className="pointer-events-none absolute -z-10 blur-lg"
            style={{
              inset: -8,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${a.glow} 0%, transparent 70%)`,
              opacity: active ? 0.85 : 0.55,
            }}
          />
          <motion.div
            className="pixelated flex items-center justify-center whitespace-nowrap border-2 px-3 py-2 font-pixel text-[10px] leading-none text-parchment-100"
            style={{ background: '#3a2416', borderColor: '#1c1108', minWidth: 112 }}
            animate={{
              boxShadow: [
                `inset 0 0 0 2px ${a.dark}, 0 0 8px ${a.glow}55`,
                `inset 0 0 0 2px ${a.sign}, 0 0 20px ${a.glow}cc`,
                `inset 0 0 0 2px ${a.dark}, 0 0 8px ${a.glow}55`,
              ],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
          >
            <span style={{ textShadow: `0 0 8px ${a.glow}aa` }}>{stall.title}</span>
          </motion.div>
        </motion.div>

        {/* Stall body: posts + counter + wares */}
        <div className="relative flex w-[152px] items-end justify-between">
          {/* left post */}
          <div className="pixelated w-3" style={{ height: 84, background: 'linear-gradient(90deg,#6b4423,#4a2f18)' }} />

          {/* counter area */}
          <div className="relative mx-[-2px] flex-1">
            {/* back wall glow */}
            <div
              className="absolute inset-x-0 bottom-6"
              style={{
                height: 40,
                background: `linear-gradient(180deg, ${a.glow}22, transparent)`,
              }}
            />
            {/* the wares (icon) on display, to the side, gently bobbing */}
            <motion.div
              className="pointer-events-none absolute right-1 top-0 text-2xl"
              style={{ filter: `drop-shadow(0 0 8px ${a.glow}aa)` }}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.15 }}
            >
              {stall.icon}
            </motion.div>
            {/* the shopkeeper working behind the counter */}
            <div className="pointer-events-none absolute left-[26%] -translate-x-1/2" style={{ bottom: 30, zIndex: 0 }}>
              <Shopper look={workerLook} variant="idle" facing="right" apron={a.stripe} />
            </div>
            {/* counter top */}
            <div className="pixelated relative z-10 h-3 w-full" style={{ background: '#8b5a2b', boxShadow: 'inset 0 2px 0 #a86e39' }} />
            {/* counter front */}
            <div
              className="pixelated relative z-10 h-10 w-full"
              style={{
                background:
                  'repeating-linear-gradient(90deg,#6b4423 0 10px,#5a3a1e 10px 20px)',
                borderTop: '2px solid #4a2f18',
              }}
            />
            {/* little lantern hanging on the counter corner */}
            <div
              className="pixelated animate-flicker absolute -right-1 top-0 h-3 w-3 rounded-full"
              style={{ background: a.glow, boxShadow: `0 0 10px 2px ${a.glow}` }}
            />
          </div>

          {/* right post */}
          <div className="pixelated w-3" style={{ height: 84, background: 'linear-gradient(90deg,#4a2f18,#6b4423)' }} />
        </div>
      </motion.button>

      {/* Shoppers gathered at this stall (self-managing, come and go) */}
      <StallCrowd />
    </motion.div>
  )
}
