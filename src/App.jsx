import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import NightMarket from './components/NightMarket.jsx'
import SignboardModal from './components/SignboardModal.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'

export default function App() {
  const [activeStall, setActiveStall] = useState(null)

  const open = useCallback((stall) => setActiveStall(stall), [])
  const close = useCallback(() => setActiveStall(null), [])

  // Lock background scroll while a signboard is open.
  useEffect(() => {
    document.body.style.overflow = activeStall ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [activeStall])

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-night-950 font-body">
      <NightMarket onOpen={open} />

      <MusicPlayer src="/lantern-pixel-loop.mp3" />

      <AnimatePresence>
        {activeStall && (
          <SignboardModal key={activeStall.id} stall={activeStall} onClose={close} />
        )}
      </AnimatePresence>

      {/* Vercel Web Analytics — private visitor metrics in your dashboard */}
      <Analytics />
    </main>
  )
}
