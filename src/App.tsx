import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart, ShoppingBag, Menu, X, ArrowDown, ArrowRight, ArrowLeft, Plus, Minus, Check } from 'lucide-react'
import Logo from './Logo'

gsap.registerPlugin(ScrollTrigger)

type Product = { id:number; name:string; cat:string; price:number; img:string; note:string; span:string; aspect:string }
const PRODUCTS: Product[] = [
  { id:1, name:'Slash Coat 01', cat:'Coats', price:2140, img:'images/garment-coat.jpg', note:'Emerald wool, magenta lining cut on the diagonal.', span:'md:col-span-5', aspect:'aspect-[3/4]' },
  { id:2, name:'Sever Dress', cat:'Dresses', price:1680, img:'images/garment-dress.jpg', note:'Asymmetric magenta silk, one shoulder removed by the cut.', span:'md:col-span-4 md:mt-32', aspect:'aspect-[3/4]' },
  { id:3, name:'Chrome Suit', cat:'Tailoring', price:1890, img:'images/garment-suit.jpg', note:'Black tailoring closed with a chrome spine chain.', span:'md:col-span-3 md:mt-10', aspect:'aspect-[3/4]' },
  { id:4, name:'Shoulder Blazer', cat:'Tailoring', price:1180, img:'images/garment-blazer.jpg', note:'Cropped emerald blazer, shoulders built like architecture.', span:'md:col-span-4', aspect:'aspect-[4/5]' },
  { id:5, name:'Spine Back', cat:'Tailoring', price:1420, img:'images/back-detail.jpg', note:'The back is the front. Chrome chain over black wool.', span:'md:col-span-4 md:mt-24', aspect:'aspect-[4/5]' },
  { id:6, name:'Chrome Heel / Silk', cat:'Objects', price:760, img:'images/still-life.jpg', note:'Sculptural chrome heel with folded magenta silk.', span:'md:col-span-4 md:mt-6', aspect:'aspect-[4/5]' },
]
const CATS = ['All','Coats','Dresses','Tailoring','Objects']
const SIZES = ['XS','S','M','L','XL']
type CartItem = { id:number; size:string; qty:number }

const load = <T,>(k:string, d:T):T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } }

export default function App() {
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('featured')
  const [wish, setWish] = useState<number[]>(() => load('sever-wish', []))
  const [cart, setCart] = useState<CartItem[]>(() => load('sever-cart', []))
  const [quick, setQuick] = useState<Product|null>(null)
  const [size, setSize] = useState('')
  const [sizeErr, setSizeErr] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [reserved, setReserved] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', date:'', note:'' })
  const [formErr, setFormErr] = useState<Record<string,string>>({})
  const [formDone, setFormDone] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const lookRef = useRef<HTMLDivElement>(null)

  useEffect(() => { localStorage.setItem('sever-wish', JSON.stringify(wish)) }, [wish])
  useEffect(() => { localStorage.setItem('sever-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { document.body.style.overflow = (quick || cartOpen || menuOpen) ? 'hidden' : '' }, [quick, cartOpen, menuOpen])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.timeline({ defaults:{ ease:'power4.out' } })
        .from('.hero-img', { clipPath:'polygon(100% 0,100% 0,100% 100%,100% 100%)', duration:1.3 })
        .from('.hero-letter', { yPercent:115, duration:1, stagger:0.07 }, '-=0.8')
        .from('.hero-slash', { scaleY:0, transformOrigin:'bottom', duration:0.9 }, '-=0.6')
        .from('.hero-meta', { y:26, opacity:0, duration:0.7, stagger:0.1 }, '-=0.5')
      gsap.utils.toArray<HTMLElement>('.reveal-line').forEach(el => {
        gsap.from(el, { yPercent:110, duration:1, ease:'power4.out',
          scrollTrigger:{ trigger:el, start:'top 88%' } })
      })
      gsap.utils.toArray<HTMLElement>('.img-unveil').forEach(el => {
        gsap.from(el, { clipPath:'polygon(0 100%,100% 100%,100% 100%,0 100%)', duration:1.2, ease:'power4.inOut',
          scrollTrigger:{ trigger:el, start:'top 85%' } })
      })
      gsap.utils.toArray<HTMLElement>('.parallax img').forEach(img => {
        gsap.fromTo(img, { yPercent:-7 }, { yPercent:7, ease:'none',
          scrollTrigger:{ trigger:img.parentElement, start:'top bottom', end:'bottom top', scrub:true } })
      })
      gsap.to('.giant-word', { xPercent:-14, ease:'none',
        scrollTrigger:{ trigger:'.giant-wrap', start:'top bottom', end:'bottom top', scrub:true } })
    }, root)
    return () => ctx.revert()
  }, [])

  const visible = useMemo(() => {
    let list = cat === 'All' ? [...PRODUCTS] : PRODUCTS.filter(p => p.cat === cat)
    if (sort === 'price-asc') list.sort((a,b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a,b) => b.price - a.price)
    if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name))
    return list
  }, [cat, sort])

  const subtotal = cart.reduce((s,i) => s + (PRODUCTS.find(p => p.id === i.id)?.price ?? 0) * i.qty, 0)
  const cartCount = cart.reduce((s,i) => s + i.qty, 0)

  const addToBag = () => {
    if (!quick) return
    if (!size) { setSizeErr(true); return }
    setCart(c => {
      const ex = c.find(i => i.id === quick.id && i.size === size)
      return ex ? c.map(i => i === ex ? { ...i, qty:i.qty+1 } : i) : [...c, { id:quick.id, size, qty:1 }]
    })
    setQuick(null); setSize(''); setSizeErr(false); setCartOpen(true)
  }
  const submitForm = (e:React.FormEvent) => {
    e.preventDefault()
    const err:Record<string,string> = {}
    if (form.name.trim().length < 2) err.name = 'Tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'That email does not look complete.'
    if (!form.date) err.date = 'Choose a fitting date.'
    setFormErr(err)
    if (!Object.keys(err).length) setFormDone(true)
  }
  const nav = [['Collection','#collection'],['Campaign','#campaign'],['Lookbook','#lookbook'],['Fitting','#fitting']]

  return (
    <div ref={root} className="bg-pine text-chrome antialiased">
      <a href="#collection" className="sr-only focus:not-sr-only focus:fixed focus:z-[90] focus:bg-acid focus:text-ink focus:px-4 focus:py-2">Skip to collection</a>

      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50 bg-ink/85 backdrop-blur border-b border-chrome/15">
        <div className="flex items-center justify-between px-4 sm:px-8 h-16">
          <a href="#top" aria-label="SÉVER home" className="text-chrome"><Logo className="h-6 sm:h-7 w-auto" /></a>
          <nav className="hidden md:flex gap-10 text-[11px] font-semibold tracking-[0.28em] uppercase" aria-label="Primary">
            {nav.map(([label,href],i) => (
              <a key={href} href={href} className="hover:text-fuchsia2 transition-colors"><span className="text-magenta2 mr-2">0{i+1}</span>{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden sm:flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase" aria-label={`Wishlist ${wish.length} items`}><Heart size={17} className={wish.length ? 'fill-magenta2 text-magenta2' : ''} /> ({wish.length})</span>
            <button onClick={() => setCartOpen(true)} className="flex items-center gap-2 min-h-[44px] px-2 text-[11px] tracking-[0.2em] uppercase hover:text-fuchsia2" aria-label={`Open bag, ${cartCount} items`}>
              <ShoppingBag size={17} /> Bag ({cartCount})
            </button>
            <button className="md:hidden min-h-[44px] min-w-[44px] grid place-items-center" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-magenta2 text-white flex flex-col p-6" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex justify-between items-center">
            <Logo className="h-7 w-auto" slash="#052E22" />
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="min-h-[44px] min-w-[44px] grid place-items-center"><X size={30} /></button>
          </div>
          <nav className="mt-16 flex flex-col gap-2" aria-label="Mobile">
            {nav.map(([label,href],i) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="display uppercase text-6xl leading-none py-2 hover:text-pine transition-colors">
                <span className="text-lg align-top mr-3">0{i+1}</span>{label}
              </a>
            ))}
          </nav>
          <p className="mt-auto text-sm tracking-[0.25em] uppercase">Collection 01 — The First Cut</p>
        </div>
      )}

      {/* HERO */}
      <section id="top" className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-pine" />
        <div className="hero-img absolute inset-y-0 right-0 w-full sm:w-[62%] lg:w-[54%]" style={{ clipPath:'polygon(18% 0,100% 0,100% 100%,0 100%)' }}>
          <img src="images/hero.jpg" alt="Model in a sculptural emerald SÉVER coat against a split emerald and magenta studio background" className="h-full w-full object-cover object-[50%_18%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-pine/70 via-transparent to-transparent sm:from-pine/40" />
        </div>
        <div className="hero-slash absolute left-[46%] top-[-10%] hidden lg:block h-[130%] w-[6px] bg-magenta2 rotate-[13deg] origin-bottom" aria-hidden="true" />
        <p className="hero-meta absolute left-4 sm:left-8 top-28 z-10 hidden sm:block text-[11px] font-bold tracking-[0.45em] uppercase text-chrome/60 [writing-mode:vertical-rl] rotate-180">Cairo — Paris — The diagonal</p>
        <p className="display absolute left-[38%] top-20 z-0 hidden lg:block text-[16vw] leading-none outline-text opacity-25 select-none" aria-hidden="true">01</p>
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 sm:px-8 pb-8 pt-24">
          <p className="hero-meta text-[11px] sm:text-xs font-bold tracking-[0.4em] uppercase text-acid">Collection 01 — The First Cut</p>
          <h1 className="display uppercase leading-[0.82] mt-3 text-[26vw] sm:text-[21vw] lg:text-[19vw]" aria-label="SÉVER">
            {'SÉVER'.split('').map((ch,i) => (
              <span key={i} className="relative inline-block overflow-hidden align-bottom pt-[0.08em] -mt-[0.08em]"><span className={`hero-letter inline-block ${i===1 ? 'text-magenta2' : ''}`}>{i===1 ? 'E' : ch}</span>{i===1 && <span className="absolute left-[18%] top-0 h-[0.16em] w-[0.09em] bg-acid -skew-x-[24deg]" aria-hidden="true" />}</span>
            ))}
          </h1>
          <div className="mt-5 flex flex-col sm:flex-row sm:items-end gap-6 justify-between">
            <p className="hero-meta max-w-md text-base sm:text-lg leading-relaxed text-chrome/90">
              Tailoring cut on the diagonal. Emerald wool, magenta silk, chrome —
              garments built like a slash through the room.
            </p>
            <div className="hero-meta flex flex-col min-[480px]:flex-row gap-3">
              <a href="#collection" className="bg-magenta2 text-white px-7 min-h-[52px] inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-bold tracking-[0.22em] uppercase hover:bg-fuchsia2 transition-colors">Enter the cut <ArrowDown size={16} /></a>
              <a href="#fitting" className="border border-chrome/50 px-7 min-h-[52px] inline-flex items-center justify-center whitespace-nowrap text-xs font-bold tracking-[0.22em] uppercase hover:border-acid hover:text-acid transition-colors">Book a fitting</a>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-pine py-2" aria-hidden="true"><div className="bg-magenta2 text-white overflow-hidden py-3 -rotate-1 scale-[1.03]">
        <div className="marquee-track flex whitespace-nowrap display uppercase text-2xl w-max">
          {[0,1].map(n => <span key={n} className="pr-2">{'Cut on the diagonal ✕ Emerald / Magenta / Chrome ✕ SÉVER ✕ '.repeat(3)}</span>)}
        </div>
      </div></div>

      {/* MANIFESTO */}
      <section className="relative px-4 sm:px-8 pt-28 pb-20 overflow-hidden">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8 relative z-10">
            <p className="text-[11px] font-bold tracking-[0.4em] uppercase text-magenta2">Manifesto</p>
            {['WE DO NOT','DECORATE.','WE CUT.'].map((line,i) => (
              <div key={line} className="overflow-hidden">
                <p className={`reveal-line display uppercase leading-[0.85] text-[17vw] md:text-[10.5vw] ${i===1 ? 'outline-text' : ''} ${i===2 ? 'text-magenta2' : ''}`}>{line}</p>
              </div>
            ))}
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-chrome/85">
              Every SÉVER garment begins as one decisive diagonal. The shoulder is architecture,
              the lining is a flash of magenta, the closure is chrome. Nothing is added that the
              cut did not ask for.
            </p>
          </div>
          <figure className="md:col-span-4 md:-mt-10 md:rotate-2">
            <div className="img-unveil parallax overflow-hidden aspect-[4/5]">
              <img src="images/portrait-close.jpg" alt="Close editorial portrait lit half in emerald shadow and half in magenta light" className="h-[114%] w-full object-cover" loading="lazy" />
            </div>
            <figcaption className="mt-3 text-[11px] tracking-[0.3em] uppercase text-chrome/60">Face, divided by light</figcaption>
          </figure>
        </div>
      </section>

      {/* CAMPAIGN */}
      <section id="campaign" className="relative">
        <div className="img-unveil parallax relative h-[78svh] md:h-[92svh] overflow-hidden">
          <img src="images/campaign-duo.jpg" alt="Two models back to back, one in an emerald suit and one in a magenta sculptural dress" className="h-[116%] w-full object-cover object-center" loading="lazy" />
        </div>
        <div className="absolute bottom-6 left-4 sm:left-8 bg-ink/80 backdrop-blur px-5 py-4 max-w-sm">
          <p className="text-[11px] font-bold tracking-[0.35em] uppercase text-acid">Campaign 01</p>
          <p className="display uppercase text-3xl mt-1">Two bodies. One slash.</p>
          <p className="text-sm text-chrome/80 mt-2">Conceptual campaign imagery created for this fictional house.</p>
        </div>
        <p className="display uppercase outline-magenta absolute top-4 right-4 text-[13vw] leading-none pointer-events-none select-none" aria-hidden="true">01</p>
      </section>

      {/* COLLECTION */}
      <section id="collection" className="px-4 sm:px-8 pt-28 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.4em] uppercase text-magenta2">The Collection</p>
            <h2 className="display uppercase leading-[0.9] mt-3 text-[15vw] md:text-[8vw]">The Cut<span className="text-magenta2">/</span>List</h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-chrome/75">Six pieces. Fictional house, fictional prices in euros. Reserve for a private fitting — no payment online.</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3" role="group" aria-label="Filter by category">
          {CATS.map(c => {
            const n = c === 'All' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c).length
            return (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat===c}
                className={`min-h-[44px] px-5 text-[11px] font-bold tracking-[0.22em] uppercase border transition-colors ${cat===c ? 'bg-magenta2 border-magenta2 text-white' : 'border-chrome/35 hover:border-acid hover:text-acid'}`}>
                {c} ({n})
              </button>
            )
          })}
          <label className="ml-auto flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] uppercase">
            Sort
            <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)} className="min-h-[44px] bg-ink border border-chrome/35 px-3 text-chrome uppercase tracking-widest text-[11px]">
              <option value="featured">Featured</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="mt-16 text-lg">Nothing survives this cut. <button className="underline text-acid" onClick={() => setCat('All')}>Show everything</button></p>
        ) : (
          <div className="mt-12 grid md:grid-cols-12 gap-x-6 gap-y-16">
            {visible.map((p,i) => (
              <article key={p.id} className={`${p.span} group`}>
                <div className={`relative overflow-hidden ${p.aspect} bg-emerald2`}>
                  <img src={p.img} alt={`${p.name} — ${p.note}`} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-hover:-rotate-1" />
                  <span className="display absolute top-3 left-4 text-4xl text-white drop-shadow">0{p.id}</span>
                  <button aria-label={`${wish.includes(p.id) ? 'Remove' : 'Add'} ${p.name} ${wish.includes(p.id) ? 'from' : 'to'} wishlist`} aria-pressed={wish.includes(p.id)}
                    onClick={() => setWish(w => w.includes(p.id) ? w.filter(x => x !== p.id) : [...w, p.id])}
                    className="absolute top-2 right-2 min-h-[44px] min-w-[44px] grid place-items-center bg-ink/60 backdrop-blur rounded-full hover:bg-magenta2 transition-colors">
                    <Heart size={18} className={wish.includes(p.id) ? 'fill-white' : ''} />
                  </button>
                  <span className="absolute bottom-0 left-0 h-1.5 bg-magenta2 w-0 group-hover:w-full transition-all duration-500" aria-hidden="true" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="display uppercase text-2xl sm:text-3xl">{p.name}</h3>
                  <p className="font-bold text-acid">€{p.price.toLocaleString('en-IE')}</p>
                </div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-chrome/55 mt-1">{p.cat}</p>
                <p className="text-sm text-chrome/80 mt-2 max-w-sm">{p.note}</p>
                <button onClick={() => { setQuick(p); setSize(''); setSizeErr(false) }}
                  className="mt-3 min-h-[44px] inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.25em] uppercase text-fuchsia2 hover:text-acid transition-colors">
                  Quick view <ArrowRight size={15} />
                </button>
                {i === 1 && <p className="display uppercase outline-text text-6xl mt-8 hidden md:block" aria-hidden="true">Slash/</p>}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* GIANT WORD */}
      <div className="giant-wrap overflow-hidden bg-ink py-6" aria-hidden="true">
        <p className="giant-word display uppercase whitespace-nowrap leading-none text-[22vw] text-emerald2">SÉVER SÉVER SÉVER</p>
      </div>

      {/* LOOKBOOK */}
      <section id="lookbook" className="pt-24 pb-20">
        <div className="px-4 sm:px-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.4em] uppercase text-magenta2">Lookbook</p>
            <h2 className="display uppercase leading-[0.9] mt-3 text-[14vw] md:text-[7vw]">In Motion</h2>
          </div>
          <div className="flex gap-2">
            <button aria-label="Scroll lookbook back" className="min-h-[48px] min-w-[48px] grid place-items-center border border-chrome/35 hover:border-acid hover:text-acid"
              onClick={() => lookRef.current?.scrollBy({ left:-window.innerWidth*0.7, behavior:'smooth' })}><ArrowLeft /></button>
            <button aria-label="Scroll lookbook forward" className="min-h-[48px] min-w-[48px] grid place-items-center border border-chrome/35 hover:border-acid hover:text-acid"
              onClick={() => lookRef.current?.scrollBy({ left:window.innerWidth*0.7, behavior:'smooth' })}><ArrowRight /></button>
          </div>
        </div>
        <div ref={lookRef} tabIndex={0} aria-label="Lookbook gallery, scrollable"
          className="no-scrollbar mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-8 pb-2">
          {[
            ['images/editorial-stairs.jpg','Model in a magenta gown descending brutalist concrete stairs','Look 01 — Descent'],
            ['images/editorial-motion.jpg','Model mid-motion, emerald coat flaring against magenta','Look 02 — Velocity'],
            ['images/fabric-macro.jpg','Macro of emerald wool, magenta silk lining and chrome zipper','Material — Wool / Silk / Chrome'],
          ].map(([src,alt,cap],i) => (
            <figure key={cap} className={`snap-start shrink-0 w-[82vw] sm:w-[52vw] lg:w-[38vw] ${i===1 ? 'lg:mt-16' : ''}`}>
              <div className="img-unveil overflow-hidden aspect-[3/4]"><img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" /></div>
              <figcaption className="mt-3 flex justify-between text-[11px] tracking-[0.3em] uppercase text-chrome/65"><span>{cap}</span><span className="text-magenta2">SÉVER/01</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FITTING */}
      <section id="fitting" className="relative bg-magenta2 text-white px-4 sm:px-8 py-24 overflow-hidden">
        <p className="display uppercase absolute -top-4 right-0 text-[20vw] leading-none text-white/10 pointer-events-none select-none" aria-hidden="true">FIT</p>
        <div className="relative grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-[11px] font-bold tracking-[0.4em] uppercase text-pine">Private Fitting</p>
            <h2 className="display uppercase leading-[0.9] mt-3 text-[15vw] md:text-[7vw]">Be cut<br/>to measure</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
              Forty minutes, one tailor, the full rail. This is a demonstration form —
              nothing is sent anywhere, and no appointment is really booked.
            </p>
          </div>
          {formDone ? (
            <div className="bg-pine text-chrome p-8 self-start" role="status">
              <Check className="text-acid" size={36} />
              <p className="display uppercase text-4xl mt-4">Request noted.</p>
              <p className="mt-3 text-chrome/85">Demo only — no data left your browser. In a real house, {form.name.split(' ')[0]}, we would write to {form.email}.</p>
              <button onClick={() => { setFormDone(false); setForm({ name:'', email:'', date:'', note:'' }) }} className="mt-6 min-h-[44px] underline text-acid text-sm tracking-widest uppercase font-bold">Make another request</button>
            </div>
          ) : (
            <form onSubmit={submitForm} noValidate className="bg-pine text-chrome p-6 sm:p-8 self-start w-full">
              {([
                ['name','Your name','text','Ada Lovelace'],
                ['email','Email','email','you@example.com'],
                ['date','Preferred date','date',''],
              ] as const).map(([key,label,type,ph]) => (
                <div key={key} className="mb-5">
                  <label htmlFor={`f-${key}`} className="text-[11px] font-bold tracking-[0.28em] uppercase">{label}</label>
                  <input id={`f-${key}`} type={type} placeholder={ph} value={form[key]}
                    onChange={e => setForm({ ...form, [key]:e.target.value })}
                    aria-invalid={!!formErr[key]} aria-describedby={formErr[key] ? `e-${key}` : undefined}
                    className="mt-2 w-full min-h-[52px] bg-ink border border-chrome/30 px-4 text-chrome placeholder:text-chrome/35" />
                  {formErr[key] && <p id={`e-${key}`} className="mt-2 text-sm text-fuchsia2" role="alert">{formErr[key]}</p>}
                </div>
              ))}
              <div className="mb-6">
                <label htmlFor="f-note" className="text-[11px] font-bold tracking-[0.28em] uppercase">Anything we should know</label>
                <textarea id="f-note" rows={3} value={form.note} onChange={e => setForm({ ...form, note:e.target.value })}
                  className="mt-2 w-full bg-ink border border-chrome/30 px-4 py-3 text-chrome" placeholder="Sizes, pieces you want on the rail…" />
              </div>
              <button type="submit" className="w-full min-h-[56px] bg-magenta2 text-white display uppercase text-xl tracking-wide hover:bg-fuchsia2 transition-colors">Request fitting</button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink px-4 sm:px-8 pt-16 pb-10 overflow-hidden">
        <Logo className="w-full max-w-3xl h-auto text-chrome" />
        <div className="mt-10 flex flex-col sm:flex-row justify-between gap-6 text-sm text-chrome/65">
          <p>SÉVER is a fictional house. Conceptual campaign imagery; no real products, prices, or appointments.</p>
          <nav className="flex gap-8 text-[11px] font-bold tracking-[0.25em] uppercase" aria-label="Footer">
            {nav.map(([label,href]) => <a key={href} href={href} className="hover:text-fuchsia2">{label}</a>)}
          </nav>
        </div>
        <p className="mt-8 text-[11px] tracking-[0.3em] uppercase text-chrome/40">Collection 01 — The First Cut · Emerald / Magenta / Chrome</p>
      </footer>

      {/* QUICK VIEW */}
      {quick && (
        <div className="fixed inset-0 z-[80] bg-ink/80 backdrop-blur-sm grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={`Quick view ${quick.name}`}
          onClick={e => { if (e.target === e.currentTarget) setQuick(null) }}>
          <div className="bg-pine w-full max-w-4xl max-h-[92svh] overflow-y-auto grid sm:grid-cols-2">
            <img src={quick.img} alt={`${quick.name} — ${quick.note}`} className="h-72 sm:h-full w-full object-cover" />
            <div className="p-6 sm:p-8 relative">
              <button onClick={() => setQuick(null)} aria-label="Close quick view" className="absolute top-3 right-3 min-h-[44px] min-w-[44px] grid place-items-center hover:text-fuchsia2"><X /></button>
              <p className="text-[11px] font-bold tracking-[0.35em] uppercase text-magenta2">{quick.cat} — 0{quick.id}</p>
              <h3 className="display uppercase text-5xl mt-2 leading-[0.9]">{quick.name}</h3>
              <p className="text-acid font-bold text-xl mt-3">€{quick.price.toLocaleString('en-IE')}</p>
              <p className="mt-4 text-chrome/85 leading-relaxed">{quick.note} Cut in the SÉVER atelier manner: one diagonal decision, no decoration.</p>
              <p className="mt-6 text-[11px] font-bold tracking-[0.28em] uppercase">Size</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choose a size">
                {SIZES.map(s => (
                  <button key={s} onClick={() => { setSize(s); setSizeErr(false) }} aria-pressed={size===s}
                    className={`min-h-[48px] min-w-[52px] px-3 border font-bold transition-colors ${size===s ? 'bg-magenta2 border-magenta2 text-white' : 'border-chrome/35 hover:border-acid'}`}>{s}</button>
                ))}
              </div>
              {sizeErr && <p className="mt-3 text-fuchsia2 text-sm" role="alert">Please choose a size first.</p>}
              <button onClick={addToBag} className="mt-7 w-full min-h-[56px] bg-magenta2 text-white display uppercase text-xl hover:bg-fuchsia2 transition-colors">Add to bag</button>
              <p className="mt-3 text-xs text-chrome/55">Demonstration only — reserving a piece does not charge or ship anything.</p>
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {cartOpen && (
        <div className="fixed inset-0 z-[80] bg-ink/70" role="dialog" aria-modal="true" aria-label="Shopping bag"
          onClick={e => { if (e.target === e.currentTarget) setCartOpen(false) }}>
          <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-pine border-l border-chrome/20 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-chrome/15">
              <h3 className="display uppercase text-3xl">Bag ({cartCount})</h3>
              <button onClick={() => setCartOpen(false)} aria-label="Close bag" className="min-h-[44px] min-w-[44px] grid place-items-center hover:text-fuchsia2"><X /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div>
                  <p className="text-lg text-chrome/85">The bag is empty. The rail is not.</p>
                  <button onClick={() => setCartOpen(false)} className="mt-4 underline text-acid font-bold tracking-widest uppercase text-sm min-h-[44px]">Browse the collection</button>
                </div>
              ) : cart.map(item => {
                const p = PRODUCTS.find(x => x.id === item.id)!
                return (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4 mb-6">
                    <img src={p.img} alt="" className="w-20 h-24 object-cover" />
                    <div className="flex-1">
                      <p className="display uppercase text-xl">{p.name}</p>
                      <p className="text-sm text-chrome/65">Size {item.size} · €{p.price.toLocaleString('en-IE')}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <button aria-label={`Decrease quantity of ${p.name}`} className="min-h-[40px] min-w-[40px] grid place-items-center border border-chrome/30"
                          onClick={() => setCart(c => c.map(i => i===item ? { ...i, qty:i.qty-1 } : i).filter(i => i.qty > 0))}><Minus size={15} /></button>
                        <span aria-label={`Quantity ${item.qty}`}>{item.qty}</span>
                        <button aria-label={`Increase quantity of ${p.name}`} className="min-h-[40px] min-w-[40px] grid place-items-center border border-chrome/30"
                          onClick={() => setCart(c => c.map(i => i===item ? { ...i, qty:i.qty+1 } : i))}><Plus size={15} /></button>
                        <button className="ml-auto text-sm underline text-chrome/65 min-h-[40px]"
                          onClick={() => setCart(c => c.filter(i => i !== item))}>Remove</button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            {cart.length > 0 && (
              <div className="p-6 border-t border-chrome/15">
                <p className="flex justify-between text-lg"><span>Subtotal</span><strong className="text-acid">€{subtotal.toLocaleString('en-IE')}</strong></p>
                {reserved ? (
                  <p className="mt-4 bg-emerald2 p-4 text-sm" role="status"><Check className="inline mr-2 text-acid" size={17} />Pieces held for your fitting — demo state, nothing was charged or sent.</p>
                ) : (
                  <button onClick={() => setReserved(true)} className="mt-4 w-full min-h-[56px] bg-magenta2 text-white display uppercase text-xl hover:bg-fuchsia2 transition-colors">Reserve for fitting</button>
                )}
                <p className="mt-3 text-xs text-chrome/55">No checkout, no payment, no shipping — this fictional house reserves pieces for private fittings only.</p>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
