import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { getAccent } from '../data/accents'
import {
  VideosContent,
  SocialContent,
  TimelineContent,
  ProjectsContent,
  AboutContent,
} from './content/renderers.jsx'

const RENDERERS = {
  videos: VideosContent,
  social: SocialContent,
  timeline: TimelineContent,
  projects: ProjectsContent,
  about: AboutContent,
}

export default function SignboardModal({ stall, onClose }) {
  const a = getAccent(stall.accent)
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const lastFocused = useRef(null)

  const Renderer = RENDERERS[stall.type] ?? AboutContent

  useEffect(() => {
    lastFocused.current = document.activeElement
    // move focus into the dialog
    const t = setTimeout(() => closeRef.current?.focus(), 30)

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      // simple focus trap
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      lastFocused.current?.focus?.()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      {/* Dimming backdrop over the market */}
      <motion.div
        className="absolute inset-0 bg-night-950/75 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />

      {/* Signboard panel */}
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="signboard-title"
        className="pixel-frame relative flex max-h-[88vh] w-full max-w-2xl flex-col"
        style={{ background: '#3a2416' }}
        initial={{ opacity: 0, scale: 0.9, y: 24, rotate: -1 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24, rotate: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      >
        {/* Wooden header bar */}
        <div
          className="relative flex items-center justify-between gap-3 border-b-4 px-4 py-3"
          style={{
            borderColor: '#1c1108',
            background:
              'repeating-linear-gradient(90deg,#5a3a1e 0 16px,#4a2f18 16px 32px)',
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl" style={{ filter: `drop-shadow(0 0 6px ${a.glow})` }}>
              {stall.icon}
            </span>
            <h2
              id="signboard-title"
              className="font-pixel text-sm text-parchment-100"
              style={{ textShadow: `0 0 10px ${a.glow}88, 2px 2px 0 #1c1108` }}
            >
              {stall.title}
            </h2>
          </div>

          {/* Pixel X close button */}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="focus-pixel group flex h-9 w-9 shrink-0 items-center justify-center border-2 font-pixel text-sm text-parchment-100 outline-none transition-transform duration-150 hover:scale-110 active:scale-95"
            style={{
              background: '#6b2418',
              borderColor: '#1c1108',
              boxShadow: 'inset 0 0 0 2px #a8331f, 3px 3px 0 rgba(0,0,0,0.4)',
            }}
          >
            ✕
          </button>
        </div>

        {/* Scrollable parchment content */}
        <div
          className="pixel-scroll relative overflow-y-auto px-5 py-5 sm:px-7"
          style={{
            background:
              'linear-gradient(180deg,#efdcb4 0%,#e8d5a8 60%,#dcc793 100%)',
            color: '#3a2416',
          }}
        >
          {/* subtle parchment speckle */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(#3a2416 1px, transparent 1px)',
              backgroundSize: '7px 7px',
            }}
          />
          <div className="relative">
            <Renderer content={stall.content} accent={a} />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
