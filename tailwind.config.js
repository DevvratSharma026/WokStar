/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        bebas: ['"Bebas Neue"', 'cursive'],
        mono:  ['"Space Mono"', 'monospace'],
      },
      colors: {
        hot:    '#ff2d55',
        cyan:   '#00ffe0',
        amber:  '#ffb800',
        bg:     '#05050a',
        bg2:    '#0d0d1a',
        card:   '#111122',
        border: '#1a1a33',
      },
      animation: {
        flicker:    'flicker 4s infinite',
        blink:      'blink 0.8s step-end infinite',
        'steam-up': 'steamUp 3s ease-out infinite',
        bob:        'bob 2s ease-in-out infinite',
        'pulse-hot':'pulseHot 2s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%,96%,100%': { opacity: '1' },
          '97%':          { opacity: '0.3' },
          '98%':          { opacity: '1' },
          '99%':          { opacity: '0.6' },
        },
        blink:    { '50%': { opacity: '0' } },
        steamUp: {
          '0%':   { transform: 'translateY(0) scaleX(1)', opacity: '0.4' },
          '100%': { transform: 'translateY(-200px) scaleX(4)', opacity: '0' },
        },
        bob: {
          '0%,100%': { transform: 'translateX(-50%) translateY(0)' },
          '50%':     { transform: 'translateX(-50%) translateY(6px)' },
        },
        pulseHot: {
          '0%,100%': { boxShadow: '0 0 20px rgba(255,45,85,0.4)' },
          '50%':     { boxShadow: '0 0 40px rgba(255,45,85,0.8)' },
        },
      },
    },
  },
  plugins: [],
}
