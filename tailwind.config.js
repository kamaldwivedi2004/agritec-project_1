/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#f0faf3',
          100: '#d6f0dd',
          200: '#aeddbc',
          300: '#7ec49a',
          400: '#4fa878',
          500: '#2d7a3a',
          600: '#1a5c2e',
          700: '#0d3b1e',
          800: '#082812',
          900: '#041508',
        },
        amber: {
          400: '#f5c842',
          500: '#e8b800',
          600: '#c99e00',
        },
        cream: '#f5f0e8',
        parchment: '#f7f9f4',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      animation: {
        'fade-up':     'fadeUp 0.8s ease both',
        'fade-left':   'fadeLeft 0.8s ease both',
        'fade-right':  'fadeRight 0.8s ease both',
        'float':       'float 5s ease-in-out infinite',
        'marquee':     'marquee 35s linear infinite',
        'pulse-ring':  'pulseRing 2.5s ease-in-out infinite',
        'sway':        'sway 4s ease-in-out infinite',
        'spin-slow':   'spin 12s linear infinite',
        'counter':     'countUp 0.6s ease both',
        'slide-in':    'slideIn 0.5s ease both',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity: 0, transform: 'translateY(40px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeLeft:  { '0%': { opacity: 0, transform: 'translateX(-40px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        fadeRight: { '0%': { opacity: 0, transform: 'translateX(40px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        float:     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        marquee:   { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        pulseRing: { '0%,100%': { boxShadow: '0 0 0 0 rgba(232,184,0,0.5)' }, '50%': { boxShadow: '0 0 0 20px rgba(232,184,0,0)' } },
        sway:      { '0%,100%': { transform: 'rotate(-4deg)' }, '50%': { transform: 'rotate(4deg)' } },
        countUp:   { '0%': { opacity: 0, transform: 'scale(0.4)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
        slideIn:   { '0%': { opacity: 0, transform: 'translateY(-10px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
      transitionDelay: {
        150: '150ms', 300: '300ms', 450: '450ms', 600: '600ms', 750: '750ms',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
