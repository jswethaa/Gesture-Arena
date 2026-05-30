/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonPink: '#FF4D8D',
        electricBlue: '#00E0FF',
        neonGreen: '#A3FF12',
        deepNavy: '#0a0b1a',
        darkNavy: '#0d0f24',
        cardBg: '#111328',
        cardBorder: '#1e2145',
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'sans-serif'],
        rajdhani: ['"Rajdhani"', 'sans-serif'],
        orbitron: ['"Orbitron"', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        glitch: {
          '0%, 100%': { textShadow: '2px 0 #FF4D8D, -2px 0 #00E0FF' },
          '33%': { textShadow: '-2px 0 #FF4D8D, 2px 0 #00E0FF' },
          '66%': { textShadow: '2px 0 #00E0FF, -2px 0 #FF4D8D' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px #FF4D8D, 0 0 20px #FF4D8D40' },
          '50%': { boxShadow: '0 0 20px #FF4D8D, 0 0 40px #FF4D8D60' },
        },
        fillBar: {
          '0%': { width: '0%' },
          '100%': { width: '84.5%' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        glitch: 'glitch 2s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2s ease-in-out infinite',
        fillBar: 'fillBar 1.5s ease-out forwards',
        scanline: 'scanline 8s linear infinite',
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(0,224,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,224,255,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
}
