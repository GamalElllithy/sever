import { useMemo, useState } from 'react'
import { Heart, ArrowUpRight } from './icons'
import SectionHead from './SectionHead'
import { PRODUCTS, CATS, type Product } from '../data'

type Props = {
  wish: number[]
  onWish: (id: number) => void
  onQuick: (p: Product) => void
}

const POS: Record<number, string> = {
  1: 'center 72%',
  2: '24% 46%',
  3: 'center 44%',
  4: 'center 48%',
  5: 'center 50%',
  6: 'center 50%',
}

export default function Collection({ wish, onWish, onQuick }: Props) {
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState<'featured' | 'asc' | 'desc'>('featured')

  const visible = useMemo(() => {
    const list = cat === 'All' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.cat === cat)
    if (sort === 'asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [cat, sort])

  return (
    <section id="collection" className="relative px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-page">
        <SectionHead num="04" label="The Cut List" note="Six pieces, concept prices" />

        <div className="mt-8 flex flex-col justify-between gap-6 md:mt-12 md:flex-row md:items-end">
          <h2 className="display text-[clamp(2.8rem,6.4vw,5.4rem)]">
            Collection 01 <em className="display-i text-maglt">— six cuts</em>
          </h2>
          <p className="body-copy max-w-[36ch] text-sm">
            Concept house, concept prices. Reserve a fitting and the piece is cut to you; nothing is
            charged on this site.
          </p>
        </div>

        {/* filters */}
        <div className="mt-8 flex flex-col gap-4 border-y border-bone/15 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-bar flex gap-1 overflow-x-auto" role="tablist" aria-label="Filter by category">
            {CATS.map((c) => {
              const count = c === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c).length
              const active = cat === c
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCat(c)}
                  className={`mono-sm shrink-0 px-3 py-2 transition-colors ${
                    active ? 'bg-bone text-ink' : 'text-bone/60 hover:text-bone'
                  }`}
                >
                  {c} <span className={active ? 'text-ink/50' : 'text-bonedim'}>({count})</span>
                </button>
              )
            })}
          </div>

          <label className="mono-sm flex items-center gap-2 text-bonedim">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as 'featured' | 'asc' | 'desc')}
              className="border border-bone/20 bg-ink px-2 py-1.5 mono-sm text-bone outline-none focus:border-mag"
            >
              <option value="featured">Featured</option>
              <option value="asc">Price ↑</option>
              <option value="desc">Price ↓</option>
            </select>
          </label>
        </div>

        {/* grid */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:grid-cols-3 md:gap-x-6 md:gap-y-16">
          {visible.map((p, i) => {
            const liked = wish.includes(p.id)
            return (
              <article
                key={p.id}
                className={`plate group relative col-span-1 ${i % 3 === 1 ? 'md:mt-16' : i % 3 === 2 ? 'md:mt-6' : ''} ${i === 3 ? 'md:-rotate-[1.2deg]' : ''}`}
                data-reveal
              >
                <button
                  onClick={() => onQuick(p)}
                  className="block w-full text-left"
                  aria-label={`Quick view ${p.name}`}
                >
                  <div className={`relative overflow-hidden bg-ink2 ${p.ratio}`}>
                    <img
                      src={p.img}
                      alt={`${p.name} — ${p.note}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{ objectPosition: POS[p.id] ?? 'center 40%' }}
                    />
                    <span className="mono-sm absolute left-3 top-3 text-bone/70">
                      {String(p.id).padStart(2, '0')}
                    </span>
                    <span className="mono-sm absolute bottom-3 right-3 flex items-center gap-1 bg-ink/70 px-2 py-1 text-bone/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      Quick view <ArrowUpRight size={11} strokeWidth={1.6} />
                    </span>
                  </div>
                </button>

                <div className="mt-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="display text-[1.5rem] leading-none md:text-[2rem]">{p.name}</h3>
                    <p className="mono-sm mt-2 text-bonedim">{p.cat}</p>
                  </div>
                  <div className="text-right">
                    <p className="mono text-bone">€{p.price.toLocaleString('en-US')}</p>
                    <button
                      onClick={() => onWish(p.id)}
                      aria-pressed={liked}
                      aria-label={liked ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
                      className="mt-2 inline-flex h-8 w-8 items-center justify-center text-bonedim transition-colors hover:text-maglt"
                    >
                      <Heart size={15} strokeWidth={1.5} className={liked ? 'fill-mag text-mag' : ''} />
                    </button>
                  </div>
                </div>
                <p className="body-copy mt-2 max-w-[34ch] text-[0.82rem] md:text-sm">{p.note}</p>
              </article>
            )
          })}
        </div>

        <p className="mono-sm mt-12 max-w-[60ch] text-bonedim">
          SÉVER is a fictional house built as a design study. Prices are part of the concept. No
          payment is taken, no order is placed, and no garment ships.
        </p>
      </div>
    </section>
  )
}
