/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep night sky
        night: {
          950: '#070a1c',
          900: '#0b1026',
          800: '#141a3a',
          700: '#1e2650',
          600: '#2b3568',
        },
        // Warm lantern / stall glow
        ember: {
          400: '#ffd27d',
          500: '#ffb347',
          600: '#ff8c42',
          700: '#e8622d',
        },
        // Muted wood browns
        wood: {
          900: '#2c1a0e',
          800: '#4a2f18',
          700: '#6b4423',
          600: '#8b5a2b',
          500: '#a86e39',
        },
        // Parchment / signboard
        parchment: {
          100: '#f5e6c4',
          200: '#e8d5a8',
          300: '#d9bf8f',
          400: '#c9a874',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        body: ['"VT323"', 'ui-monospace', 'monospace'],
        clean: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        pixel: '4px 4px 0 0 rgba(0,0,0,0.45)',
        'pixel-lg': '6px 6px 0 0 rgba(0,0,0,0.5)',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
        flicker: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '45%': { opacity: '0.85', filter: 'brightness(1.15)' },
          '55%': { opacity: '0.95', filter: 'brightness(0.9)' },
          '70%': { opacity: '1', filter: 'brightness(1.2)' },
        },
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        flicker: 'flicker 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
