import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from './icons'
import SectionHead from './SectionHead'
import { PLATES } from '../data'

export default function Lookbook() {
  const rail = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.7), behavior: 'smooth' })
  }

  return (
    <section id="lookbook" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-page px-5 md:px-10">
        <SectionHead num="05" label="In Motion" note="Ten plates, drag to travel" />
        <div className="mt-8 flex flex-col justify-between gap-6 md:mt-12 md:flex-row md:items-end">
          <h2 className="display max-w-[20ch] text-[clamp(2.8rem,6.6vw,5.6rem)]">
            Ten frames <em className="display-i text-maglt">between the fittings.</em>
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollBy(-1)}
              className="flex h-11 w-11 items-center justify-center border border-bone/25 text-bone/80 transition-colors hover:border-bone hover:text-bone"
              aria-label="Previous plate"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => scrollBy(1)}
              className="flex h-11 w-11 items-center justify-center border border-bone/25 text-bone/80 transition-colors hover:border-bone hover:text-bone"
              aria-label="Next plate"
            >
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={rail}
        className="lookbook no-bar mt-10 flex cursor-grab gap-4 overflow-x-auto px-5 pb-4 active:cursor-grabbing md:mt-14 md:gap-6 md:px-10"
        tabIndex={0}
        aria-label="Lookbook, scroll horizontally"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') scrollBy(1)
          if (e.key === 'ArrowLeft') scrollBy(-1)
        }}
      >
        {PLATES.map((p) => (
          <figure key={p.src} className="plate w-[78vw] shrink-0 sm:w-[46vw] md:w-[31vw] lg:w-[26vw]">
            <div className="overflow-hidden bg-ink2">
              <img
                src={p.src}
                alt={`${p.title} — ${p.cap}`}
                loading="lazy"
                className="h-full w-full object-cover aspect-[3/4]"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="mono-sm text-mag">{p.num}</span>
              <span className="mono-sm text-bone/80">{p.title}</span>
              <span className="mono-sm hidden flex-1 text-right text-bonedim sm:block">{p.cap}</span>
            </figcaption>
          </figure>
        ))}
        <div className="w-5 shrink-0 md:w-10" aria-hidden="true" />
      </div>
    </section>
  )
}
