import { useEffect, useRef, useState } from 'react'
import { LEAVES, PRODUCTS, PLATES, type Leaf } from '../data'
import { ArrowRight, ArrowLeft, Heart } from './icons'

type Props = {
  index: number
  onAdvance: () => void
  onJump: (i: number) => void
  reduced: boolean
}

const clamp = (v: number, a = 6, b = 94) => Math.min(b, Math.max(a, v))

export default function Stage({ index, onAdvance, onJump, reduced }: Props) {
  const leaf = LEAVES[index]
  const next = LEAVES[(index + 1) % LEAVES.length]

  const stage = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const startPt = useRef<{ x: number; y: number } | null>(null)
  const axis = useRef<'none' | 'h'>('none')

  const [x, setX] = useState(50)
  const [flying, setFlying] = useState(false)
  const [piece, setPiece] = useState(0)
  const [plate, setPlate] = useState(0)
  const [wish, setWish] = useState<number[]>([])
  const [form, setForm] = useState({ name: '', email: '', date: '' })
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  /* keep the next plate warm */
  useEffect(() => {
    const img = new Image()
    img.src = next.img
  }, [next.img])

  useEffect(() => {
    setPiece(0)
    setPlate(0)
  }, [index])

  const cut = () => {
    if (flying) return
    setFlying(true)
    window.setTimeout(
      () => {
        onAdvance()
        setX(50)
        setFlying(false)
      },
      reduced ? 180 : 620,
    )
  }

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
        setX(50)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const posFrom = (clientX: number) => {
    const el = stage.current
    if (!el) return 50
    const r = el.getBoundingClientRect()
    return clamp(((clientX - r.left) / r.width) * 100)
  }

  const activeImg =
    leaf.kind === 'collection' ? PRODUCTS[piece].img : leaf.kind === 'lookbook' ? PLATES[plate].src : leaf.img
  const activeAlt =
    leaf.kind === 'collection' ? `${PRODUCTS[piece].name} — ${PRODUCTS[piece].note}` : leaf.kind === 'lookbook' ? `${PLATES[plate].title} — ${PLATES[plate].cap}` : leaf.alt

  /* the cut opens as it travels: the deeper the drag, the wider the colour shows */
  const depth = Math.min(1, Math.abs(x - 50) / 44)
  const gap = 0.6 + depth * 7.4
  const shift = depth * 9

  const leftPoly = `polygon(0 0, ${x + gap}% 0, ${x - gap}% 100%, 0 100%)`
  const rightPoly = `polygon(${x + gap}% 0, 100% 0, 100% 100%, ${x - gap}% 100%)`

  const halfStyle = (side: 'l' | 'r'): React.CSSProperties => ({
    clipPath: side === 'l' ? leftPoly : rightPoly,
    transform: flying
      ? `translateX(${side === 'l' ? '-104%' : '104%'}) rotate(${side === 'l' ? '-3deg' : '3deg'})`
      : `translateX(${side === 'l' ? -shift : shift}%)`,
    opacity: flying ? 0 : 1,
    transition: flying
      ? `transform ${reduced ? 180 : 620}ms cubic-bezier(.19,1,.22,1), opacity ${reduced ? 180 : 520}ms ease`
      : 'none',
  })

  return (
    <div
      ref={stage}
      className="stage fixed inset-0 select-none overflow-hidden bg-ink"
      onPointerDown={(e) => {
        if (flying) return
        dragging.current = true
        startPt.current = { x: e.clientX, y: e.clientY }
        if (e.pointerType === 'mouse') {
          axis.current = 'h'
          setX(posFrom(e.clientX))
        }
      }}
      onPointerMove={(e) => {
        if (!dragging.current || flying) return
        if (axis.current === 'none' && startPt.current) {
          const dx = e.clientX - startPt.current.x
          const dy = e.clientY - startPt.current.y
          if (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy)) axis.current = 'h'
        }
        if (axis.current === 'h') setX(posFrom(e.clientX))
      }}
      onPointerUp={() => {
        if (!dragging.current) return
        dragging.current = false
        axis.current = 'none'
        if (Math.abs(x - 50) > 14) cut()
        else setX(50)
      }}
      onPointerLeave={() => {
        if (!dragging.current) return
        dragging.current = false
        axis.current = 'none'
        if (Math.abs(x - 50) > 14) cut()
        else setX(50)
      }}
    >
      {/* what lies underneath: the colour world the cut exposes */}
      <div key={`bed-${activeImg}`} className="absolute inset-0" aria-hidden="true">
        <img
          src={next.img}
          alt=""
          className="h-full w-full object-cover grayscale contrast-[1.08] brightness-[1.12]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(155deg,#E4007C_0%,#FF7A2F_58%,#F3E2C6_100%)] opacity-90 mix-blend-color" />
      </div>

      {/* the cloth: monochrome photograph + printed type, split in two */}
      {(['l', 'r'] as const).map((side) => (
        <div key={side} className="absolute inset-0" style={halfStyle(side)} aria-hidden={side === 'r'}>
          <img
            src={activeImg}
            alt={side === 'l' ? activeAlt : ''}
            className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.05] brightness-[0.94]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/55" />

        </div>
      ))}

      {/* scrim so the printed page stays legible over any photograph */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[58%] bg-gradient-to-t from-ink via-ink/80 to-transparent md:h-[46%]" />

      {/* the printed page, above the cloth */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-[11.5rem] md:px-10 md:pb-28">
        <div className="mx-auto max-w-page">
          <p className="mono mb-3 text-mag">{leaf.meta}</p>
          {leaf.kind === 'cover' ? (
            <h1 className="display leading-[0.8] text-[clamp(3.4rem,17vw,15rem)]">SÉVER</h1>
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

      {/* the seam */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1={x + 0.4} y1="0" x2={x - 0.4} y2="100" stroke="#E4007C" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1={x + gap} y1="0" x2={x - gap} y2="100" stroke="#EFE9DE" strokeOpacity="0.22" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1={x + gap - 0.5} y1="0" x2={x - gap - 0.5} y2="100" stroke="#000" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>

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
            <div className="border border-bone/15 bg-ink/80 p-4 backdrop-blur-md">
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
            <div className="border border-bone/15 bg-ink/80 p-4 backdrop-blur-md">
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
            <div className="border border-bone/15 bg-ink/85 p-4 backdrop-blur-md">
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
              setX(50)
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
                  setX(50)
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
