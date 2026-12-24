/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0B',
        ink2: '#121214',
        ink3: '#1A1A1D',
        bone: '#EFE9DE',
        bonedim: '#9C968C',
        mag: '#E4007C',
        maglt: '#FF3E9E',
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
