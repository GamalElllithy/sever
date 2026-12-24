import { useRef, useState } from 'react'

type Props = { src: string; alt: string }

/**
 * The house device, made physical: drag the diagonal to cut the frame.
 * Left of the cut stays monochrome, right of it holds the colour.
 */
export default function CutReveal({ src, alt }: Props) {
  const [x, setX] = useState(44)
  const ref = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const fromClientX = (clientX: number) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const next = ((clientX - r.left) / r.width) * 100
    setX(Math.min(90, Math.max(10, next)))
  }

  const nudge = (delta: number) => setX((v) => Math.min(90, Math.max(10, v + delta)))

  return (
    <div
      ref={ref}
      className="relative h-[64svh] w-full select-none overflow-hidden bg-ink2 md:h-[82svh]"
      onPointerDown={(e) => {
        dragging.current = true
        fromClientX(e.clientX)
      }}
      onPointerMove={(e) => {
        if (dragging.current) fromClientX(e.clientX)
      }}
      onPointerUp={() => {
        dragging.current = false
      }}
      onPointerLeave={() => {
        dragging.current = false
      }}
    >
      {/* colour plate */}
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />

      {/* monochrome plate, clipped to the left of the cut */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `polygon(0 0, ${x}% 0, ${x - 5}% 100%, 0 100%)` }}
        aria-hidden="true"
      >
        <img
          src={src}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover grayscale contrast-[1.08] brightness-[0.92]"
        />
      </div>

      {/* the cut itself */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line
          x1={x}
          y1="0"
          x2={x - 5}
          y2="100"
          stroke="#E4007C"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* handle */}
      <button
        type="button"
        role="slider"
        aria-label="Drag to cut the frame and reveal the colour underneath"
        aria-valuemin={10}
        aria-valuemax={90}
        aria-valuenow={Math.round(x)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            nudge(-4)
          }
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            nudge(4)
          }
        }}
        className="absolute top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-mag bg-ink/50 text-mag backdrop-blur-sm transition-transform hover:scale-110"
        style={{ left: `${x - 2.5}%` }}
      >
        <span className="mono-sm">cut</span>
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-5 md:px-10 md:pb-7">
        <p className="mono-sm text-bone/80">Drag the cut — the colour is underneath</p>
        <p className="mono-sm hidden text-bone/50 sm:block">← → on a keyboard</p>
      </div>
    </div>
  )
}
