import { useEffect, useRef, useState } from 'react'
import { PRODUCTS, PLATES, CAMPAIGN, CREDITS, type Product } from '../data'
import { ArrowRight, Heart } from './icons'

const MATERIALS: [string, string, string][] = [
  ['images/mat-01.jpg', 'Wool', 'Black, dense, holds a crease'],
  ['images/mat-02.jpg', 'Silk', 'Bone, cut on the bias'],
  ['images/mat-03.jpg', 'Lining', 'Grey, hidden entirely'],
  ['images/mat-04.jpg', 'Cotton', 'Cream, unlined'],
]

const NAV: [string, string][] = [
  ['manifesto', 'Manifesto'],
  ['cut', 'The Cut'],
  ['campaign', 'Campaign'],
  ['pieces', 'Pieces'],
  ['lookbook', 'Lookbook'],
  ['film', 'Film'],
  ['atelier', 'Atelier'],
  ['material', 'Material'],
  ['fitting', 'Fitting'],
]

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (setOn(true), io.disconnect())),
      { rootMargin: '-8% 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${on ? 'is-in' : ''} ${className}`}>
      {children}
    </div>
  )
}

function Marquee({ text, tone = 'paper' }: { text: string; tone?: 'paper' | 'red' | 'ink' }) {
  return (
    <div className={`marquee-band ${tone === 'red' ? 'is-red' : tone === 'ink' ? 'is-ink' : ''}`} aria-hidden="true">
      <div className="marquee-track">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="marquee-item">
            {text} <em>◆</em>
          </span>
        ))}
      </div>
    </div>
  )
}

function SectionHead({ num, label, note }: { num: string; label: string; note: string }) {
  return (
    <div className="flex items-baseline justify-between border-t border-bone/15 pt-4">
      <p className="mono text-mag">
        {num} — {label}
      </p>
      <p className="mono-sm text-bonedim">{note}</p>
    </div>
  )
}

/* the cut, kept as one section of the page: drag it open and the colour is underneath */
function CutPanel() {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef({ on: false, x: 0 })
  const [open, setOpen] = useState(false)

  const set = (x: number, gap: number) => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--sx', x.toFixed(2))
    el.style.setProperty('--open', gap.toFixed(2))
  }

  useEffect(() => {
    set(0, open ? 46 : 0.8)
  }, [open])

  const release = () => {
    if (!drag.current.on) return
    drag.current.on = false
    if (Math.abs(drag.current.x) > 12) setOpen((o) => !o)
    else set(0, open ? 46 : 0.8)
  }

  return (
    <div
      ref={ref}
      className={`cut-panel ${open ? 'is-open' : ''}`}
      onPointerDown={(e) => {
        drag.current.on = true
        const r = e.currentTarget.getBoundingClientRect()
        drag.current.x = ((e.clientX - r.left) / r.width) * 100 - 50
        set(drag.current.x, Math.min(44, Math.abs(drag.current.x) * 0.8 + 0.8))
      }}
      onPointerMove={(e) => {
        if (!drag.current.on) return
        const r = e.currentTarget.getBoundingClientRect()
        drag.current.x = ((e.clientX - r.left) / r.width) * 100 - 50
        set(drag.current.x, Math.min(44, Math.abs(drag.current.x) * 0.8 + 0.8))
      }}
      onPointerUp={release}
      onPointerLeave={release}
    >
      <div className="cut-bed" aria-hidden="true">
        <img src="images/campaign-06.jpg" alt="" />
        <div className="cut-tint" />
      </div>
      <div className="cut-half cut-l" aria-hidden="true">
        <img src="images/portrait-seated.jpg" alt="" />
      </div>
      <div className="cut-half cut-r" aria-hidden="true">
        <img src="images/portrait-seated.jpg" alt="A model in a black gown, seated, cut by a diagonal seam." />
      </div>
      <div className="cut-seam" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 md:p-10">
        <p className="mono mb-2 text-mag">The house method</p>
        <p className="display max-w-[18ch] text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[0.95]">
          One diagonal. <em className="display-i text-maglt">Nothing else.</em>
        </p>
      </div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="mono-sm absolute bottom-5 right-5 z-20 flex items-center gap-2 border border-mag px-4 py-3 text-mag hover:bg-mag hover:text-white md:bottom-10 md:right-10"
      >
        {open ? 'Close the cut' : 'Cut it open'} <ArrowRight size={14} />
      </button>
    </div>
  )
}

function PieceCard({ p, onOpen }: { p: Product; onOpen: () => void }) {
  return (
    <button onClick={onOpen} className="plate group relative block w-full text-left">
      <div className={`overflow-hidden bg-ink2 ${p.ratio}`}>
        <img src={p.img} alt={`${p.name} — ${p.note}`} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <p className="display text-xl leading-none">{p.name}</p>
        <p className="mono-sm text-bonedim">€{p.price.toLocaleString('en-US')}</p>
      </div>
      <p className="mono-sm mt-2 text-bonedim">{p.note}</p>
      <span className="mono-sm mt-2 inline-block border-b border-bone/40 pb-1 text-bone">View piece</span>
    </button>
  )
}

export default function Site() {
  const [detail, setDetail] = useState<Product | null>(null)
  const [wish, setWish] = useState<number[]>([])
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', date: '' })
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      for (const el of els) {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.72)))
        el.style.setProperty('--p', p.toFixed(3))
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = detail ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDetail(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [detail])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-bone/15 bg-ink">
        <div className="mx-auto flex max-w-page items-center justify-between px-5 py-3 md:px-10">
          <a href="#top" className="mono text-bone">
            SÉVER
          </a>
          <nav className="no-bar hidden gap-5 overflow-x-auto md:flex">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="mono-sm text-bone/55 hover:text-bone">
                {label}
              </a>
            ))}
          </nav>
          <a href="#fitting" className="mono-sm border border-bone/30 px-3 py-2 text-bone hover:border-mag hover:text-mag">
            Reserve a fitting
          </a>
        </div>
      </header>

      {/* cover */}
      <section id="top" className="relative flex h-[100svh] min-h-[560px] items-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            data-parallax
            src="images/cover.jpg"
            alt="A model in black, lit from the side."
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#171410]/90 via-[#171410]/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-page px-5 pb-16 md:px-10 md:pb-20">
          <p className="mono mb-3 text-[#F0A184]">Issue 01 — The First Cut · AW 26</p>
          <h1 className="display leading-[0.8] text-ink text-[clamp(4rem,20vw,18rem)]">SÉVER</h1>
          <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-[#E7DFD1]">
            Six pieces, one diagonal. Cut once, never adjusted.
          </p>
          <a href="#manifesto" className="mono mt-8 inline-flex items-center gap-2 text-ink">
            Scroll <ArrowRight size={14} />
          </a>
        </div>
      </section>

      <Marquee text="Six pieces, one diagonal" />
      <Marquee text="Cut once, never adjusted" tone="red" />

      {/* manifesto */}
      <section id="manifesto" className="mx-auto max-w-page px-5 py-20 md:px-10 md:py-32">
        <SectionHead num="01" label="Manifesto" note="House note" />
        <Reveal className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <h2 className="display text-[clamp(2.2rem,6vw,4.6rem)] leading-[0.92]">
              We do not decorate. <em className="display-i text-maglt">We cut.</em>
            </h2>
            <p className="body-copy mt-6 max-w-[46ch]">
              Every SÉVER piece begins as one diagonal drawn on paper. What the cut removes is the
              design; what is left has to hold on its own.
            </p>
          </div>
          <figure className="md:col-span-5">
            <div className="overflow-hidden">
              <img
                data-parallax
                src="images/portrait-plinth.jpg"
                alt="A model seated on a plinth, one knee up."
                className="reveal-photo aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="mono-sm mt-3 text-bonedim">Plinth — studio, one light</figcaption>
          </figure>
        </Reveal>
      </section>

      {/* the cut */}
      <section id="cut" className="mx-auto max-w-page px-5 md:px-10">
        <SectionHead num="02" label="The Cut" note="Drag it open" />
        <div className="mt-6 h-[70vh] min-h-[420px] md:h-[80vh]">
          <CutPanel />
        </div>
        <p className="body-copy mt-5 max-w-[52ch] text-sm">
          The page is a bolt of cloth. Drag across it and the seam opens: what shows through is the
          next image, in colour. There is a button if you would rather not drag.
        </p>
      </section>

      {/* campaign */}
      <section id="campaign" className="mx-auto max-w-page px-5 py-20 md:px-10 md:py-32">
        <SectionHead num="03" label="Campaign" note="Five plates" />
        <Reveal className="mt-8 md:mt-12">
          <h2 className="display max-w-[20ch] text-[clamp(2rem,5vw,4rem)] leading-[0.94]">
            Shot at the edge of <em className="display-i text-maglt">the walk.</em>
          </h2>
          <p className="body-copy mt-5 max-w-[46ch]">
            The last second backstage, the first second on the runway, and the light that sits
            between them.
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 md:mt-16 md:grid-cols-12 md:gap-6">
          {CAMPAIGN.map((c, i) => (
            <figure
              key={c.src}
              className={`plate ${i === 0 ? 'col-span-2 md:col-span-7' : i === 1 ? 'md:col-span-5 md:mt-16' : i === 2 ? 'md:col-span-5' : i === 3 ? 'md:col-span-7 md:-mt-10' : 'col-span-2 md:col-span-12'}`}
            >
              <div className="overflow-hidden bg-ink2">
                <img
                  src={c.src}
                  alt={`${c.title} — ${c.cap}`}
                  loading="lazy"
                  className={`w-full object-cover ${i === 4 ? 'aspect-[21/9]' : 'aspect-[4/5]'}`}
                />
              </div>
              <figcaption className="mono-sm mt-2 text-bonedim">
                {c.num} — {c.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* pieces */}
      <section id="pieces" className="mx-auto max-w-page px-5 pb-20 md:px-10 md:pb-32">
        <SectionHead num="04" label="Cut List" note="Six pieces" />
        <Reveal className="mt-8 md:mt-12">
          <h2 className="display max-w-[22ch] text-[clamp(2rem,5vw,4rem)] leading-[0.94]">
            Six pieces. <em className="display-i text-maglt">Nothing decorative.</em>
          </h2>
          <p className="body-copy mt-5 max-w-[46ch]">
            Concept house, concept prices. Nothing is sold online: reserve a fitting and the piece is
            cut to you.
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-16 md:grid-cols-12 md:gap-x-6 md:gap-y-14">
          {PRODUCTS.map((p) => (
            <div key={p.id} className={p.span}>
              <Reveal>
                <PieceCard p={p} onOpen={() => setDetail(p)} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* lookbook */}
      <section id="lookbook" className="border-y border-bone/10 bg-ink2/40">
        <div className="mx-auto max-w-page px-5 py-20 md:px-10 md:py-32">
          <SectionHead num="05" label="Lookbook" note="Ten frames" />
          <Reveal className="mt-8 md:mt-12">
            <h2 className="display max-w-[24ch] text-[clamp(2rem,5vw,4rem)] leading-[0.94]">
              Ten frames between <em className="display-i text-maglt">fittings.</em>
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-5 md:gap-5">
            {PLATES.map((p, i) => (
              <figure key={p.src} className={`plate ${i % 3 === 1 ? 'md:mt-10' : ''}`}>
                <div className="overflow-hidden bg-ink2">
                  <img
                    src={p.src}
                    alt={`${p.title} — ${p.cap}`}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <figcaption className="mono-sm mt-2 text-bonedim">
                  {p.num} — {p.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* film */}
      <section id="film" className="film-wrap h-[62vh] min-h-[380px] md:h-[86vh]">
        <video autoPlay muted loop playsInline poster="film-poster.jpg" aria-label="Campaign film, looped">
          <source src="film.mp4" type="video/mp4" />
        </video>
        <div className="film-line">
          <p className="mono">Film — Issue 01, cut in camera</p>
          <p className="mono-sm">Looping · silent</p>
        </div>
      </section>
      <Marquee text="The last second backstage" />

      {/* atelier */}
      <section id="atelier" className="mx-auto max-w-page px-5 py-20 md:px-10 md:py-32">
        <SectionHead num="06" label="Atelier" note="Rue de la Coupe" />
        <Reveal className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <h2 className="display text-[clamp(2rem,4.6vw,3.6rem)] leading-[0.94]">
              One table. <em className="display-i text-maglt">One blade.</em>
            </h2>
            <p className="body-copy mt-5 max-w-[40ch]">
              Two cutters, a rail of toiles and a room that keeps its own light. Fittings happen
              here, by appointment, one at a time.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-7 md:gap-5">
            {['atelier-01.jpg', 'atelier-02.jpg', 'atelier-03.jpg', 'atelier-04.jpg'].map((s, i) => (
              <figure key={s} className={`plate ${i % 2 ? 'md:mt-8' : ''}`}>
                <img
                  src={`images/${s}`}
                  alt="The atelier: table, rail, and work in progress."
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* material */}
      <section id="material" className="mx-auto max-w-page px-5 pb-20 md:px-10 md:pb-32">
        <SectionHead num="07" label="Material" note="Four fabrics" />
        <Reveal className="mt-8 md:mt-12">
          <h2 className="display max-w-[22ch] text-[clamp(2rem,4.6vw,3.6rem)] leading-[0.94]">
            Four materials. <em className="display-i text-maglt">Nothing decorative.</em>
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {MATERIALS.map(([src, name, note], i) => (
              <figure key={src} className={`plate ${i % 2 ? 'md:mt-10' : ''}`}>
                <div className="overflow-hidden bg-ink2">
                  <img src={src} alt={`${name} — ${note}.`} loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </div>
                <figcaption className="mt-3">
                  <p className="display text-xl leading-none">{name}</p>
                  <p className="mono-sm mt-2 text-bonedim">{note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* fitting */}
      <section id="fitting" className="border-t border-bone/10">
        <div className="mx-auto max-w-page px-5 py-20 md:px-10 md:py-32">
          <SectionHead num="08" label="Fitting" note="By appointment" />
          <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="display text-[clamp(2rem,4.6vw,3.6rem)] leading-[0.94]">
                Reserve <em className="display-i text-maglt">a fitting.</em>
              </h2>
              <p className="body-copy mt-5 max-w-[38ch]">
                SÉVER is a concept house. This form does not send anything anywhere: it is here to
                show how the house would take a request.
              </p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              {sent ? (
                <div role="status" className="border border-bone/20 p-6">
                  <p className="mono text-mag">Request noted</p>
                  <p className="body-copy mt-3 text-sm">
                    Thank you, {form.name.split(' ')[0]}. This is a concept house, so nothing was
                    booked and no email was sent.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', email: '', date: '' })
                    }}
                    className="mono-sm mt-4 border-b border-bone/40 pb-1 text-bone"
                  >
                    Another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (form.name.trim().length < 2) return setErr('Tell the atelier your name.')
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setErr('That email looks incomplete.')
                    if (!form.date) return setErr('Choose a date.')
                    setErr(null)
                    setSent(true)
                  }}
                >
                  {(['name', 'email', 'date'] as const).map((f) => (
                    <input
                      key={f}
                      type={f === 'email' ? 'email' : f === 'date' ? 'date' : 'text'}
                      value={form[f]}
                      onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                      placeholder={f === 'name' ? 'Full name' : f === 'email' ? 'you@example.com' : ''}
                      aria-label={f}
                      className="mono mt-3 w-full border-b border-bone/25 bg-transparent py-3 text-bone outline-none placeholder:text-bonedim/60 focus:border-mag [color-scheme:dark]"
                    />
                  ))}
                  {err ? <p className="mono-sm mt-3 text-maglt">{err}</p> : null}
                  <button type="submit" className="mono mt-6 w-full bg-bone px-4 py-4 text-ink hover:bg-mag hover:text-white">
                    Send request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-bone/10">
        <div className="mx-auto flex max-w-page flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="mono text-bone">SÉVER — Issue 01</p>
          <p className="mono-sm text-bonedim">
            Concept house. {CREDITS.length} photographs, Pexels Licence. Nothing is sold online.
          </p>
        </div>
      </footer>

      {/* piece detail view */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/95 p-0 md:items-center md:p-6" role="dialog" aria-modal="true" aria-label={detail.name}>
          <button className="absolute inset-0 cursor-default" aria-label="Close" onClick={() => setDetail(null)} />
          <div className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-bone/15 bg-ink">
            <div className="grid md:grid-cols-2">
              <img src={detail.img} alt={`${detail.name} — ${detail.note}`} className="h-64 w-full object-cover md:h-full" />
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="mono text-mag">{detail.cat}</p>
                    <h3 className="display mt-2 text-3xl leading-none">{detail.name}</h3>
                  </div>
                  <p className="mono text-bone">€{detail.price.toLocaleString('en-US')}</p>
                </div>
                <p className="body-copy mt-4 text-sm">{detail.note}</p>
                <dl className="mono-sm mt-6 grid grid-cols-2 gap-3 text-bonedim">
                  <div>
                    <dt className="text-bone">Cut</dt>
                    <dd>One diagonal, back and side</dd>
                  </div>
                  <div>
                    <dt className="text-bone">Made</dt>
                    <dd>To order, at the atelier</dd>
                  </div>
                </dl>
                <div className="mt-6 flex gap-2">
                  <button
                    onClick={() =>
                      setWish((w) => (w.includes(detail.id) ? w.filter((v) => v !== detail.id) : [...w, detail.id]))
                    }
                    aria-pressed={wish.includes(detail.id)}
                    className="mono-sm flex items-center gap-2 border border-bone/25 px-4 py-3 text-bone/80 hover:border-bone"
                  >
                    <Heart size={12} className={wish.includes(detail.id) ? 'fill-mag text-mag' : ''} />
                    {wish.includes(detail.id) ? 'Saved' : 'Save'}
                  </button>
                  <a
                    href="#fitting"
                    onClick={() => setDetail(null)}
                    className="mono-sm flex-1 bg-bone px-4 py-3 text-center text-ink hover:bg-mag hover:text-white"
                  >
                    Reserve a fitting
                  </a>
                </div>
                <button onClick={() => setDetail(null)} className="mono-sm mt-5 border-b border-bone/40 pb-1 text-bone">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
