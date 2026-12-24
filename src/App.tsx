import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav'
import Cover from './components/Cover'
import Manifesto from './components/Manifesto'
import CutReveal from './components/CutReveal'
import Atelier from './components/Atelier'
import Campaign from './components/Campaign'
import Collection from './components/Collection'
import Lookbook from './components/Lookbook'
import Materials from './components/Materials'
import Fitting from './components/Fitting'
import Footer from './components/Footer'
import QuickView from './components/QuickView'
import Bag from './components/Bag'
import type { CartItem, Product } from './data'

gsap.registerPlugin(ScrollTrigger)

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  const [wish, setWish] = useState<number[]>(() => load('sever.wish', []))
  const [cart, setCart] = useState<CartItem[]>(() => load('sever.bag', []))
  const [quick, setQuick] = useState<Product | null>(null)
  const [bagOpen, setBagOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem('sever.wish', JSON.stringify(wish))
    } catch {
      /* storage unavailable */
    }
  }, [wish])

  useEffect(() => {
    try {
      localStorage.setItem('sever.bag', JSON.stringify(cart))
    } catch {
      /* storage unavailable */
    }
  }, [cart])

  /* ---------------- motion ---------------- */
  useEffect(() => {
    const onScroll = () => {
      const el = progress.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${p})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      // hero
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-hero-img]', {
        clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
        duration: 1.5,
        ease: 'power4.inOut',
      })
        .from('[data-hero-line] .wordmark', { yPercent: 118, duration: 1.15, ease: 'power4.out' }, '-=1.1')
        .from('[data-hero-rule]', { scaleX: 0, duration: 1.2, ease: 'power4.inOut' }, '-=0.85')
        .from('[data-hero-fade]', { y: 18, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.9')

      // masked lines
      gsap.utils.toArray<HTMLElement>('[data-mask]').forEach((el) => {
        gsap.from(el, {
          yPercent: 108,
          duration: 1.05,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
        })
      })

      // soft reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })

      // image unveils
      gsap.utils.toArray<HTMLElement>('[data-unveil]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.25,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      // parallax
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((wrap) => {
        const img = wrap.querySelector('img')
        if (!img) return
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    }, root)

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      window.removeEventListener('load', onLoad)
      ctx.revert()
    }
  }, [])

  /* ---------------- handlers ---------------- */
  const toggleWish = (id: number) =>
    setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))

  const addToBag = (p: Product, size: string) => {
    setCart((c) => {
      const found = c.find((i) => i.id === p.id && i.size === size)
      return found
        ? c.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id: p.id, size, qty: 1 }]
    })
    setQuick(null)
    setBagOpen(true)
  }

  const changeQty = (id: number, size: string, delta: number) =>
    setCart((c) =>
      c
        .map((i) => (i.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    )

  const removeItem = (id: number, size: string) =>
    setCart((c) => c.filter((i) => !(i.id === id && i.size === size)))

  const bagCount = cart.reduce((n, i) => n + i.qty, 0)

  return (
    <div ref={root} className="relative min-h-screen bg-ink text-bone">
      <div className="grain" aria-hidden="true" />
      <div className="fixed left-0 top-0 z-[60] h-[2px] w-full bg-transparent" aria-hidden="true">
        <div ref={progress} className="h-full w-full origin-left scale-x-0 bg-mag" />
      </div>

      <a
        href="#collection"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to the collection
      </a>

      <Nav
        bagCount={bagCount}
        wishCount={wish.length}
        onOpenBag={() => setBagOpen(true)}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <Cover />
        <Manifesto />
        <section id="cut-it" className="relative py-14 md:py-24">
          <div className="mx-auto mb-8 flex max-w-page items-end justify-between px-5 md:mb-10 md:px-10">
            <h2 className="display text-[clamp(2.4rem,7vw,6rem)] leading-[0.86]">
              Cut it <em className="display-i text-maglt">yourself.</em>
            </h2>
            <p className="mono-sm hidden max-w-[20ch] text-right text-bonedim md:block">
              One diagonal, in your hand. Everything left of it is the house.
            </p>
          </div>
          <CutReveal
            src="images/campaign-03.jpg"
            alt="Runway: a model in a lilac ruffled mini dress and platform shoes, dark theatre behind."
          />
        </section>
        <Atelier />
        <Campaign />
        <Collection wish={wish} onWish={toggleWish} onQuick={setQuick} />
        <Lookbook />
        <Materials />
        <Fitting />
      </main>

      <Footer />

      <QuickView
        product={quick}
        wished={quick ? wish.includes(quick.id) : false}
        onClose={() => setQuick(null)}
        onAdd={addToBag}
        onWish={toggleWish}
      />
      <Bag
        open={bagOpen}
        items={cart}
        onClose={() => setBagOpen(false)}
        onQty={changeQty}
        onRemove={removeItem}
      />
    </div>
  )
}
