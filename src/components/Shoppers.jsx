import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'

// ---------------------------------------------------------------------------
//  A living pixel night-market crowd:
//   • StallCrowd  — customers arrive, browse a while, then leave (per stall)
//   • Passersby   — people strolling the road, coming and going
//   • Shopper     — the shared sprite (used for customers, passers-by, workers)
// ---------------------------------------------------------------------------

const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)]
const coin = () => (Math.random() < 0.5 ? 'right' : 'left')
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((p) => p[1])

const COATS = ['#8a3b46', '#33586b', '#5a4a86', '#6b7a2f', '#a8632f', '#7a4a2f', '#3f6b52', '#8a5a86', '#b5763a', '#4a5a8a']
const SKINS = ['#e8b98f', '#f0c6a0', '#d9a679', '#c8895e', '#a86a45']
const HAIRS = ['#2b1a12', '#3a2a1a', '#1c130c', '#4a3520', '#5a3a1a', '#151515']
const HATS = [null, null, null, '#22303a', '#3a2416', '#6b2418', '#2f3a22']
const LANTS = ['#ffb347', '#ff6b4a', '#ffd27d', null, null, null]

export function randomLook() {
  return {
    coat: rnd(COATS),
    skin: rnd(SKINS),
    hair: rnd(HAIRS),
    hat: rnd(HATS),
    lantern: rnd(LANTS),
    scale: 0.85 + Math.random() * 0.3,
    bobDur: 2 + Math.random() * 1.8,
    bobDelay: Math.random() * 2,
  }
}

// ---------------------------------------------------------------------------
//  Shopper sprite
// ---------------------------------------------------------------------------
export function Shopper({ look, variant = 'idle', facing = 'right', apron = null }) {
  const { coat, skin, hair, hat, lantern, scale, bobDur = 2.4, bobDelay = 0 } = look
  const faceRight = facing === 'right'
  const walking = variant === 'walk'

  const legTx = walking
    ? { duration: 0.42, repeat: Infinity, ease: 'easeInOut' }
    : { duration: 0.2 }

  return (
    <motion.div
      className="relative flex flex-col items-center"
      style={{ transform: `scale(${scale})`, transformOrigin: 'bottom center' }}
      animate={{ y: walking ? [0, -2, 0] : [0, -1, 0] }}
      transition={{ duration: walking ? 0.42 : bobDur, repeat: Infinity, ease: 'easeInOut', delay: bobDelay }}
    >
      <div
        className="absolute"
        style={{ bottom: -2, width: 15, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.35)', filter: 'blur(1px)' }}
      />

      <div style={{ transform: faceRight ? 'none' : 'scaleX(-1)' }} className="relative flex flex-col items-center">
        {hat && <div className="pixelated" style={{ width: 16, height: 4, background: hat, marginBottom: -1 }} />}
        <div className="pixelated" style={{ width: 12, height: 3, background: hair }} />
        <div className="pixelated relative" style={{ width: 12, height: 9, background: skin }}>
          <span className="absolute" style={{ right: 2, top: 3, width: 2, height: 2, background: '#2b1a12' }} />
        </div>
        <div
          className="pixelated relative"
          style={{ width: 16, height: 14, background: coat, boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.25)' }}
        >
          {apron && <span className="absolute" style={{ left: 3, bottom: 0, width: 10, height: 9, background: apron }} />}
          <span className="absolute" style={{ [faceRight ? 'right' : 'left']: -2, top: 3, width: 3, height: 9, background: coat }} />
        </div>
        <div className="relative flex gap-1" style={{ height: 9 }}>
          <motion.span
            className="pixelated"
            style={{ width: 4, height: 9, background: '#2f2016', transformOrigin: 'top center' }}
            animate={walking ? { rotate: [18, -18, 18] } : { rotate: 0 }}
            transition={legTx}
          />
          <motion.span
            className="pixelated"
            style={{ width: 4, height: 9, background: '#231810', transformOrigin: 'top center' }}
            animate={walking ? { rotate: [-18, 18, -18] } : { rotate: 0 }}
            transition={legTx}
          />
        </div>

        {lantern && (
          <motion.div
            className="pixelated absolute"
            style={{
              [faceRight ? 'right' : 'left']: -8,
              bottom: 9,
              width: 6,
              height: 7,
              borderRadius: 3,
              background: lantern,
              boxShadow: `0 0 8px 2px ${lantern}`,
            }}
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>
    </motion.div>
  )
}

// ---------------------------------------------------------------------------
//  A customer with a full lifecycle: walk in → browse → walk out
// ---------------------------------------------------------------------------
function Customer({ look, facing, slotX, fromDir, exitDir, preplaced, onExit }) {
  const controls = useAnimationControls()
  const ref = useRef(null)
  const [variant, setVariant] = useState(preplaced ? 'idle' : 'walk')
  const [face, setFace] = useState(preplaced ? facing : fromDir === 'right' ? 'left' : 'right')

  useEffect(() => {
    let alive = true
    // A calm stroll, matching the road passers-by (~26–72 px/s).
    const SPEED = 32 + Math.random() * 26
    const dur = (d) => Math.min(12, Math.max(1.4, Math.abs(d) / SPEED))

    // Measure the stall's on-screen position (via the positioned parent, which
    // is unaffected by this sprite's own transform) so customers can walk to /
    // from the actual screen edges instead of vanishing mid-scene.
    const parent = ref.current?.offsetParent
    const pr = parent ? parent.getBoundingClientRect() : null
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1200
    const homeLeft = pr ? pr.left - 8 : 0
    const homeRight = pr ? pr.left + 8 : 16
    const center = pr ? pr.left : 0
    const offRight = pr ? vw - homeLeft + 40 : slotX + 500
    const offLeft = pr ? -homeRight - 40 : slotX - 500

    // Use the NEAREST screen edge so the visible stroll stays short and its
    // pace stays natural instead of getting compressed into a sprint.
    const edgeRight = pr ? vw - center <= center : exitDir === 'right'
    const edgeX = edgeRight ? offRight : offLeft
    const walkInFace = edgeX > slotX ? 'left' : 'right'
    const walkOutFace = edgeX > slotX ? 'right' : 'left'

    const run = async () => {
      if (preplaced) {
        controls.set({ x: slotX })
      } else {
        controls.set({ x: edgeX })
        setFace(walkInFace)
        await controls.start({ x: slotX, transition: { duration: dur(slotX - edgeX), ease: 'linear' } })
        if (!alive) return
        setVariant('idle')
        setFace(facing)
      }
      await wait(4000 + Math.random() * 7000)
      if (!alive) return
      setVariant('walk')
      setFace(walkOutFace)
      // Walk all the way off the nearest screen edge before leaving the scene.
      await controls.start({ x: edgeX, transition: { duration: dur(edgeX - slotX), ease: 'linear' } })
      if (!alive) return
      onExit()
    }
    run()
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      ref={ref}
      className="absolute bottom-0 left-0"
      animate={controls}
      initial={{ x: preplaced ? slotX : fromDir === 'right' ? 2500 : -2500 }}
    >
      <div style={{ marginLeft: -8 }}>
        <Shopper look={look} variant={variant} facing={face} />
      </div>
    </motion.div>
  )
}

// ---------------------------------------------------------------------------
//  StallCrowd — self-managing queue in front of one stall
// ---------------------------------------------------------------------------
export default function StallCrowd() {
  const cfg = useRef(null)
  if (!cfg.current) {
    const capacity = 2 + Math.floor(Math.random() * 3) // 2..4 spots
    const spacing = 19
    cfg.current = {
      facing: coin(),
      slots: Array.from({ length: capacity }, (_, i) => (i - (capacity - 1) / 2) * spacing),
      busyness: 0.3 + Math.random() * 0.6, // some stalls popular, some quiet
    }
  }
  const { facing, slots, busyness } = cfg.current

  const [occupants, setOccupants] = useState([])
  const idRef = useRef(0)

  // Seed an initial (already-standing) crowd so the market looks alive at load.
  useEffect(() => {
    const seedCount = Math.floor(Math.random() * (slots.length + 1))
    const chosen = shuffle(slots.map((_, i) => i)).slice(0, seedCount)
    setOccupants(
      chosen.map((slot) => ({
        id: idRef.current++,
        slot,
        look: randomLook(),
        fromDir: coin(),
        exitDir: coin(),
        preplaced: true,
      })),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Spawner — occasionally fills an empty slot with a new arrival.
  useEffect(() => {
    let timer
    const tick = () => {
      setOccupants((prev) => {
        const used = new Set(prev.map((o) => o.slot))
        const free = slots.map((_, i) => i).filter((i) => !used.has(i))
        if (free.length && Math.random() < busyness) {
          const slot = rnd(free)
          return [...prev, { id: idRef.current++, slot, look: randomLook(), fromDir: coin(), exitDir: coin(), preplaced: false }]
        }
        return prev
      })
      timer = setTimeout(tick, 1800 + Math.random() * 3800)
    }
    timer = setTimeout(tick, 1200 + Math.random() * 2500)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const remove = (id) => setOccupants((prev) => prev.filter((o) => o.id !== id))

  return (
    <div className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2" style={{ bottom: -18 }}>
      <div className="relative" style={{ width: 1, height: 40 }}>
        {occupants.map((o) => (
          <Customer
            key={o.id}
            look={o.look}
            facing={facing}
            slotX={slots[o.slot]}
            fromDir={o.fromDir}
            exitDir={o.exitDir}
            preplaced={o.preplaced}
            onExit={() => remove(o.id)}
          />
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
//  Passersby — a handful of shoppers wandering the road, coming and going
// ---------------------------------------------------------------------------
function newTrip() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1200
  const dir = coin()
  const speed = 26 + Math.random() * 46
  const from = dir === 'right' ? -80 : w + 80
  const to = dir === 'right' ? w + 80 : -80
  const look = randomLook()
  look.scale *= 1.18 // keep road strollers in scale with the enlarged stalls
  return {
    dir,
    from,
    to,
    dur: (w + 160) / speed,
    gap: 800 + Math.random() * 6000,
    look,
    bottom: 2 + Math.random() * 22,
  }
}

function Wanderer({ startDelay = 0 }) {
  const controls = useAnimationControls()
  const [trip, setTrip] = useState(() => newTrip())

  useEffect(() => {
    let alive = true
    const loop = async () => {
      await wait(startDelay * 1000)
      while (alive) {
        const t = newTrip()
        setTrip(t)
        controls.set({ x: t.from })
        await controls.start({ x: t.to, transition: { duration: t.dur, ease: 'linear' } })
        if (!alive) break
        await wait(t.gap)
      }
    }
    loop()
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div className="absolute" style={{ bottom: trip.bottom }} animate={controls} initial={{ x: trip.from }}>
      <Shopper look={trip.look} variant="walk" facing={trip.dir} />
    </motion.div>
  )
}

export function Passersby({ count = 5 }) {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[24] h-16 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <Wanderer key={i} startDelay={i * 1.6} />
      ))}
    </div>
  )
}
