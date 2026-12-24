/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#F1EADE',
        ink2: '#E7DFD1',
        ink3: '#DCD2C2',
        bone: '#171410',
        bonedim: '#6E655A',
        mag: '#C4401A',
        maglt: '#A8330F',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '1600px' },
      transitionTimingFunction: { cut: 'cubic-bezier(.19,1,.22,1)' },
    },
  },
  plugins: [],
}
