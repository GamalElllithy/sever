import { useEffect, useRef, useState } from 'react'
import { LEAVES, PRODUCTS, PLATES } from '../data'
import { ArrowRight, ArrowLeft, Heart } from './icons'

type Props = {
  index: number
  onAdvance: () => void
  onJump: (i: number) => void
  reduced: boolean
}

/* x is the seam's offset from centre, in percent of the stage width */
const clamp = (v: number, a = -44, b = 44) => Math.min(b, Math.max(a, v))
const THRESH = 12

export default function Stage({ index, onAdvance, onJump, reduced }: Props) {
  const leaf = LEAVES[index]
  const next = LEAVES[(index + 1) % LEAVES.length]

  const stage = useRef<HTMLDivElement>(null)
  const M = useRef({ x: 0, target: 0, v: 0, drag: false, flying: false, raf: 0, last: 0, px: 0, pt: 0 })

  const [flying, setFlying] = useState(false)
  const [intro, setIntro] = useState(true)
  const firstCover = useRef(true)
  const [piece, setPiece] = useState(0)
  const [plate, setPlate] = useState(0)
  const [wish, setWish] = useState<number[]>([])
  const [form, setForm] = useState({ name: '', email: '', date: '' })
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  /* one write per frame, transforms only: the browser never lays out during motion */
  useEffect(() => {
    const t = window.setTimeout(() => {
      firstCover.current = false
    }, 2400)
    return () => clearTimeout(t)
  }, [])

  const write = () => {
    const el = stage.current
    if (!el) return
    const s = M.current
    const depth = Math.min(1, Math.abs(s.x) / 44)
    el.style.setProperty('--sx', s.x.toFixed(3))
    el.style.setProperty('--open', (0.6 + depth * 7.4).toFixed(3))
  }

  const tick = (t: number) => {
    const s = M.current
    const dt = s.last ? Math.min(50, t - s.last) : 16.7
    s.last = t
    const k = dt / 16.7
    if (s.drag) {
      /* the seam tracks the pointer within a frame or two */
      s.x += (s.target - s.x) * Math.min(1, 0.8 * k)
    } else {
      /* released: momentum carries it, friction brings it back */
      s.target *= Math.pow(0.94, k)
      s.x += (s.target - s.x) * Math.min(1, 0.22 * k)
    }
    write()
    if (s.drag || Math.abs(s.target) > 0.03 || Math.abs(s.x) > 0.03) {
      s.raf = requestAnimationFrame(tick)
    } else {
      s.x = 0
      s.target = 0
      s.last = 0
      s.raf = 0
      write()
    }
  }

  const kick = () => {
    const s = M.current
    if (s.raf) return
    s.last = 0
    s.raf = requestAnimationFrame(tick)
  }

  const posFrom = (clientX: number) => {
    const el = stage.current
    if (!el) return 0
    const r = el.getBoundingClientRect()
    return clamp(((clientX - r.left) / r.width) * 100 - 50)
  }

  const reset = () => {
    const s = M.current
    s.x = 0
    s.target = 0
    s.v = 0
    write()
  }

  const cut = () => {
    const s = M.current
    const el = stage.current
    if (s.flying || !el) return
    s.flying = true
    s.drag = false
    setFlying(true)
    el.classList.remove('is-settling')
    el.classList.add('is-flying')
    window.setTimeout(
      () => {
        onAdvance()
        s.x = 0
        s.target = 0
        s.v = 0
        write()
      },
      reduced ? 90 : 330,
    )
    window.setTimeout(
      () => {
        el.classList.remove('is-flying')
        el.classList.add('is-settling')
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            el.classList.remove('is-settling')
            s.flying = false
            setFlying(false)
          }),
        )
      },
      reduced ? 170 : 680,
    )
  }

  const release = () => {
    const s = M.current
    if (!s.drag) return
    s.drag = false
    const projected = s.x + s.v * 150
    if (Math.abs(projected) > THRESH) cut()
    else {
      s.target = 0
      s.v = 0
      kick()
    }
  }

  /* the seam's lean, matched to the clipped diagonal at any size */
  useEffect(() => {
    const set = () => {
      const el = stage.current
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--ang', ((Math.atan2(0.06 * r.width, r.height) * 180) / Math.PI).toFixed(3) + 'deg')
    }
    set()
    window.addEventListener('resize', set)
    return () => window.removeEventListener('resize', set)
  }, [])

  /* scrolling pulls the cloth too: one gesture, inertial, no page jump */
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const s = M.current
      if (s.flying) return
      const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
      s.target = clamp(s.target + d * 0.09)
      kick()
      if (Math.abs(s.target) > 22) cut()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        cut()
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onJump((index - 1 + LEAVES.length) % LEAVES.length)
        reset()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    setPiece(0)
    setPlate(0)
  }, [index])

  /* the cover is cut open once, on arrival */
  useEffect(() => {
    const t = window.setTimeout(() => setIntro(false), reduced ? 120 : 1500)
    return () => clearTimeout(t)
  }, [reduced])

  /* every page decoded before it is asked for, so nothing lands mid-cut */
  useEffect(() => {
    let dead = false
    const decode = async (urls: string[]) => {
      for (const u of urls) {
        if (dead) return
        const img = new Image()
        img.src = u
        try {
          await img.decode()
        } catch {
          /* a failed decode just means the browser will load it normally */
        }
      }
    }
    decode(LEAVES.map((l) => l.img))
    const idle = window.setTimeout(() => decode([...PRODUCTS.map((p) => p.img), ...PLATES.map((p) => p.src)]), 1800)
    return () => {
      dead = true
      clearTimeout(idle)
    }
  }, [])

  const activeImg =
    leaf.kind === 'collection' ? PRODUCTS[piece].img : leaf.kind === 'lookbook' ? PLATES[plate].src : leaf.img
  const activeAlt =
    leaf.kind === 'collection'
      ? `${PRODUCTS[piece].name} — ${PRODUCTS[piece].note}`
      : leaf.kind === 'lookbook'
        ? `${PLATES[plate].title} — ${PLATES[plate].cap}`
        : leaf.alt

  return (
    <div
      ref={stage}
      className="stage fixed inset-0 select-none overflow-hidden bg-ink"
      onPointerDown={(e) => {
        const s = M.current
        if (s.flying) return
        s.drag = true
        s.px = e.clientX
        s.pt = performance.now()
        s.v = 0
        s.target = posFrom(e.clientX)
        kick()
      }}
      onPointerMove={(e) => {
        const el = stage.current
        if (el) {
          el.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3))
          el.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3))
        }
        const s = M.current
        if (!s.drag || s.flying) return
        const now = performance.now()
        const nx = posFrom(e.clientX)
        const dt = Math.max(1, now - s.pt)
        s.v = s.v * 0.6 + ((nx - s.x) / dt) * 0.4
        s.pt = now
        s.px = e.clientX
        s.target = nx
        kick()
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
    >
      {/* what lies beneath: the colour world the cut exposes */}
      <div key={`bed-${next.img}`} aria-hidden="true" className="absolute inset-0">
        <img src={next.img} alt="" decoding="async" className="h-full w-full object-cover grayscale" />
        <div className="absolute inset-0 bg-[linear-gradient(155deg,rgba(228,0,124,0.86)_0%,rgba(255,122,47,0.72)_58%,rgba(243,226,198,0.5)_100%)]" />
      </div>

      {/* the cloth: one photograph split in two, moved by transform only */}
      {(['l', 'r'] as const).map((side) => (
        <div key={side} className={`cloth-half cloth-${side} absolute inset-0`} aria-hidden={side === 'r'}>
          <img
            src={activeImg}
            alt={side === 'l' ? activeAlt : ''}
            decoding="async"
            className="h-full w-full object-cover grayscale contrast-[1.05] brightness-[0.94]"
          />
        </div>
      ))}

      {/* scrim so the printed page stays legible over any photograph */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[58%] bg-gradient-to-t from-ink via-ink/80 to-transparent md:h-[46%]" />

      {/* the printed page, above the cloth */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-[11.5rem] md:px-10 md:pb-28">
        <div key={index} className="leaf-in mx-auto max-w-page">
          <p className="mono mb-3 text-mag">{leaf.meta}</p>
          {leaf.kind === 'cover' ? (
            <h1 className="display leading-[0.8] text-[clamp(3.4rem,17vw,15rem)]" aria-label="SÉVER">
              {'SÉVER'.split('').map((ch, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={firstCover.current ? 'letter is-settling' : 'letter'}
                  style={{ ['--i' as string]: i } as React.CSSProperties}
                >
                  {ch}
                </span>
              ))}
            </h1>
          ) : (
            <h1 className="display max-w-[16ch] text-[clamp(2.4rem,7.4vw,6.4rem)] leading-[0.9]">
              {leaf.title.map((line) => (
                <span key={line} className="block">
                  {leaf.accent && line.includes(leaf.accent) ? (
                    <>
                      {line.replace(leaf.accent, '')}
                      <em className="display-i text-maglt">{leaf.accent}</em>
                    </>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>
          )}
          <p className="body-copy mt-4 max-w-[42ch] text-sm md:text-base">{leaf.body}</p>
        </div>
      </div>

      {/* the seam, and the lit edge of the opening */}
      <div className="seam" aria-hidden="true" />
      <div className="seam-edge" aria-hidden="true" />


      {/* one photograph that refuses the frame, on the campaign leaf only */}
      {leaf.kind === 'campaign' && (
        <figure className="escape-plate" aria-hidden="true">
          <img src="images/campaign-05.jpg" alt="" />
        </figure>
      )}

      {/* the entrance: the cover is cut open */}
      {intro && (
        <div className="veil" aria-hidden="true">
          <div className="veil-half veil-l" />
          <div className="veil-half veil-r" />
          <div className="veil-seam" />
        </div>
      )}

      {/* ---------- interface, above the cloth ---------- */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
        <a href="#stage" className="pointer-events-auto mono text-bone">
          SÉVER
        </a>
        <p className="mono text-bone/60">
          {leaf.num} / {String(LEAVES.length).padStart(2, '0')} — {leaf.label}
        </p>
      </header>

      {/* right-hand panel: the parts that must stay usable */}
      {(leaf.kind === 'collection' || leaf.kind === 'lookbook' || leaf.kind === 'fitting') && (
        <div className="absolute right-4 top-20 z-20 w-[min(88vw,320px)] md:right-10 md:top-24">
          {leaf.kind === 'collection' && (
            <div className="border border-bone/15 bg-ink/90 p-4">
              <div className="flex items-baseline justify-between">
                <p className="mono text-bone">{PRODUCTS[piece].name}</p>
                <p className="mono text-bone">€{PRODUCTS[piece].price.toLocaleString('en-US')}</p>
              </div>
              <p className="mono-sm mt-1 text-bonedim">{PRODUCTS[piece].note}</p>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {PRODUCTS.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => setPiece(i)}
                    aria-pressed={i === piece}
                    aria-label={p.name}
                    className={`relative aspect-square overflow-hidden border ${
                      i === piece ? 'border-mag' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={p.img} alt="" className="h-full w-full object-cover grayscale" loading="lazy" />
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() =>
                    setWish((w) => (w.includes(PRODUCTS[piece].id) ? w.filter((v) => v !== PRODUCTS[piece].id) : [...w, PRODUCTS[piece].id]))
                  }
                  aria-pressed={wish.includes(PRODUCTS[piece].id)}
                  className="mono-sm flex items-center gap-2 border border-bone/25 px-3 py-2 text-bone/80 hover:border-bone"
                >
                  <Heart size={12} className={wish.includes(PRODUCTS[piece].id) ? 'fill-mag text-mag' : ''} />
                  {wish.includes(PRODUCTS[piece].id) ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={() => onJump(LEAVES.length - 1)}
                  className="mono-sm flex-1 bg-bone px-3 py-2 text-ink hover:bg-mag hover:text-white"
                >
                  Reserve a fitting
                </button>
              </div>
            </div>
          )}

          {leaf.kind === 'lookbook' && (
            <div className="border border-bone/15 bg-ink/90 p-4">
              <p className="mono text-bone">
                {PLATES[plate].num} — {PLATES[plate].title}
              </p>
              <p className="mono-sm mt-1 text-bonedim">{PLATES[plate].cap}</p>
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {PLATES.map((p, i) => (
                  <button
                    key={p.src}
                    onClick={() => setPlate(i)}
                    aria-pressed={i === plate}
                    aria-label={`Plate ${p.num} — ${p.title}`}
                    className={`aspect-square overflow-hidden border ${
                      i === plate ? 'border-mag' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={p.src} alt="" className="h-full w-full object-cover grayscale" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {leaf.kind === 'fitting' && (
            <div className="border border-bone/15 bg-ink/92 p-4">
              {sent ? (
                <div role="status">
                  <p className="mono text-mag">Request noted</p>
                  <p className="body-copy mt-2 text-sm">
                    Thank you, {form.name.split(' ')[0]}. This is a concept house, so nothing was
                    actually booked and no email was sent.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', email: '', date: '' })
                    }}
                    className="mono-sm mt-3 border-b border-bone/40 pb-1 text-bone"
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
                  <p className="mono text-bone">Request a fitting</p>
                  {(['name', 'email', 'date'] as const).map((f) => (
                    <input
                      key={f}
                      type={f === 'email' ? 'email' : f === 'date' ? 'date' : 'text'}
                      value={form[f]}
                      onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                      placeholder={f === 'name' ? 'Full name' : f === 'email' ? 'you@example.com' : ''}
                      aria-label={f}
                      className="mono-sm mt-2 w-full border-b border-bone/25 bg-transparent py-2 text-bone outline-none placeholder:text-bonedim/60 focus:border-mag [color-scheme:dark]"
                    />
                  ))}
                  {err ? <p className="mono-sm mt-2 text-maglt">{err}</p> : null}
                  <button type="submit" className="mono-sm mt-3 w-full bg-bone px-3 py-2 text-ink hover:bg-mag hover:text-white">
                    Send request
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}

      {/* ---------- the way in ---------- */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-row items-center justify-between gap-3 px-4 pb-4 md:px-10 md:pb-7">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              onJump((index - 1 + LEAVES.length) % LEAVES.length)
              reset()
            }}
            aria-label="Previous plate"
            className="hidden h-10 w-10 shrink-0 items-center justify-center border border-bone/25 text-bone/70 hover:border-bone hover:text-bone sm:flex"
          >
            <ArrowLeft size={14} />
          </button>
          <div className="no-bar flex items-center gap-1 overflow-x-auto">
            {LEAVES.map((l, i) => (
              <button
                key={l.id}
                onClick={() => {
                  onJump(i)
                  reset()
                }}
                aria-current={i === index}
                className={`mono-sm shrink-0 px-2 py-2 ${
                  i === index ? 'text-mag' : 'text-bone/40 hover:text-bone'
                }`}
              >
                {l.num}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <p className="mono-sm hidden text-bone/50 sm:block">Drag across the cloth — or press →</p>
          <button
            onClick={cut}
            className="mono-sm flex items-center gap-2 border border-mag px-4 py-3 text-mag transition-colors hover:bg-mag hover:text-white"
          >
            Cut <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
