/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        dark: {
          bg: '#0a0e27',
          card: '#1e293b',
          tertiary: '#334155',
          accent: '#22d3ee',
          accent2: '#4ade80',
          accent3: '#f472b6',
          text: '#f8fafc',
          muted: '#94a3b8',
          subtle: '#64748b',
          border: '#334155',
        },
        light: {
          bg: '#faf6f1',
          card: '#f5efe6',
          tertiary: '#e7e0d5',
          accent: '#c2410c',
          accent2: '#d97706',
          accent3: '#15803d',
          text: '#292524',
          muted: '#78716c',
          subtle: '#a8a29e',
          border: '#e7e0d5',
        }
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'pixel-pop': 'pixelPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'glitch': 'glitch 0.1s ease-in-out',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pixelPop: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-2px)' },
          '40%': { transform: 'translateX(2px)' },
          '60%': { transform: 'translateX(-1px)' },
          '80%': { transform: 'translateX(1px)' },
        }
      }
    },
  },
  plugins: [],
}