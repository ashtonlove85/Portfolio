import { motion } from 'framer-motion'

// A single hanging paper lantern that sways from its top anchor point.
export default function Lantern({ color = '#ff6b4a', size = 28, cordLength = 34, delay = 0 }) {
  return (
    <motion.div
      className="relative flex flex-col items-center"
      style={{ transformOrigin: 'top center' }}
      animate={{ rotate: [-4, 4, -4] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {/* Cord */}
      <div style={{ width: 2, height: cordLength, background: '#3a2416' }} />
      {/* Top cap */}
      <div
        className="pixelated"
        style={{ width: size * 0.4, height: 4, background: '#2c1a0e' }}
      />
      {/* Body — glowing paper lantern */}
      <motion.div
        className="pixelated animate-flicker relative"
        style={{
          width: size,
          height: size * 1.15,
          background: `radial-gradient(circle at 50% 40%, ${color} 0%, ${color} 55%, rgba(0,0,0,0.25) 100%)`,
          borderRadius: '45% 45% 45% 45% / 50% 50% 50% 50%',
          boxShadow: `0 0 22px 4px ${color}66, inset -3px -3px 0 rgba(0,0,0,0.25)`,
        }}
        animate={{ opacity: [0.92, 1, 0.92] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {/* paper ribs */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: 'inherit',
            background:
              'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 3px, transparent 3px 8px)',
          }}
        />
      </motion.div>
      {/* Bottom tassel */}
      <div style={{ width: 2, height: 5, background: '#f4c542' }} />
    </motion.div>
  )
}
