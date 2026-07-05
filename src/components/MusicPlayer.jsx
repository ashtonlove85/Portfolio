import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Looping background music with a small pixel volume slider (top-right).
// Opt-in by design: nothing plays until the visitor taps the note, so it never
// ambushes anyone (nice for recruiters / quiet rooms). A gentle pulse invites
// the click; once playing, the speaker button mutes/unmutes.
export default function MusicPlayer({ src }) {
  const audioRef = useRef(null)
  const [volume, setVolume] = useState(0.35)
  const [muted, setMuted] = useState(false)
  const [started, setStarted] = useState(false)

  // Keep the element's volume in sync.
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume
  }, [volume, muted])

  const play = () => {
    const a = audioRef.current
    if (!a) return
    a.volume = muted ? 0 : volume
    a.play()
      .then(() => setStarted(true))
      .catch(() => {})
  }

  const onButton = () => {
    if (!started) {
      setMuted(false)
      play()
      return
    }
    setMuted((m) => !m)
  }

  const off = muted || volume === 0
  const icon = !started ? '♪' : off ? '🔇' : '🔊'

  return (
    <div
      className="pointer-events-auto absolute right-3 top-3 z-[60] flex items-center gap-2 border-2 px-2 py-1.5 sm:right-6 sm:top-6"
      style={{
        background: '#3a2416',
        borderColor: '#1c1108',
        boxShadow: 'inset 0 0 0 2px #6b4423, 3px 3px 0 rgba(0,0,0,0.4)',
      }}
    >
      <audio ref={audioRef} src={src} loop preload="auto" />

      <motion.button
        type="button"
        onClick={onButton}
        aria-label={!started ? 'Play music' : off ? 'Unmute music' : 'Mute music'}
        title={!started ? 'Play music' : off ? 'Unmute' : 'Mute'}
        className="focus-pixel flex h-6 w-6 items-center justify-center text-sm leading-none text-ember-400 outline-none transition-transform duration-150 hover:scale-110 active:scale-95"
        // Pulse to invite the first click; stop once music is playing.
        animate={started ? { scale: 1, opacity: 1 } : { scale: [1, 1.18, 1], opacity: [0.8, 1, 0.8] }}
        transition={started ? { duration: 0.15 } : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {icon}
      </motion.button>

      {!started && (
        <span className="hidden font-body text-base leading-none text-ember-400/90 sm:inline">
          tap to play
        </span>
      )}

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={muted ? 0 : volume}
        onChange={(e) => {
          setVolume(parseFloat(e.target.value))
          setMuted(false)
          if (!started) play()
        }}
        aria-label="Music volume"
        className="vol-slider focus-pixel w-16 sm:w-20"
      />
    </div>
  )
}
