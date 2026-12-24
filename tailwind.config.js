/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { pine:'#052E22', emerald2:'#0A4A36', magenta2:'#E4007C', fuchsia2:'#FF2E9A', chrome:'#E8E8EC', ink:'#04120D', acid:'#C8F04A' },
    fontFamily: { display:['Anton','Archivo','sans-serif'], sans:['Archivo','Helvetica Neue','Arial','sans-serif'] },
  }},
  plugins: [],
}
