import { useEffect, useState } from 'react'
import { X, Heart } from './icons'
import { SIZES, type Product } from '../data'

type Props = {
  product: Product | null
  wished: boolean
  onClose: () => void
  onAdd: (p: Product, size: string) => void
  onWish: (id: number) => void
}

export default function QuickView({ product, wished, onClose, onAdd, onWish }: Props) {
  const [size, setSize] = useState('')
  const [err, setErr] = useState(false)

  useEffect(() => {
    setSize('')
    setErr(false)
  }, [product])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (product) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [product, onClose])

  if (!product) return null

  return (
    <div className="fixed inset-0 z-[75] flex items-end justify-center bg-ink/85 backdrop-blur-sm md:items-center">
      <button className="absolute inset-0 cursor-default" onClick={onClose} aria-label="Close quick view" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} details`}
        className="relative z-10 max-h-[92svh] w-full overflow-y-auto border border-bone/15 bg-ink2 md:max-w-4xl"
      >
        <div className="grid md:grid-cols-2">
          <div className="plate is-open relative bg-ink">
            <img
              src={product.img}
              alt={`${product.name} — ${product.note}`}
              className="h-full w-full object-cover aspect-[4/5] md:aspect-auto md:min-h-[520px]"
            />
          </div>

          <div className="relative p-6 md:p-10">
            <button
              onClick={onClose}
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center text-bone/70 hover:text-bone"
              aria-label="Close"
            >
              <X size={18} strokeWidth={1.5} />
            </button>

            <p className="mono-sm text-mag">{product.cat}</p>
            <h3 className="display mt-3 text-[2.4rem] leading-none md:text-[3rem]">{product.name}</h3>
            <p className="mono mt-3 text-bone">€{product.price.toLocaleString('en-US')}</p>
            <p className="body-copy mt-5">{product.note}</p>

            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <p className="mono-sm text-bone/70">Size</p>
                <button
                  onClick={() => onWish(product.id)}
                  aria-pressed={wished}
                  className="mono-sm flex items-center gap-2 text-bonedim hover:text-maglt"
                >
                  <Heart size={13} strokeWidth={1.5} className={wished ? 'fill-mag text-mag' : ''} />
                  {wished ? 'Saved' : 'Save'}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSize(s)
                      setErr(false)
                    }}
                    aria-pressed={size === s}
                    className={`mono-sm h-10 min-w-[46px] border px-3 transition-colors ${
                      size === s ? 'border-bone bg-bone text-ink' : 'border-bone/25 text-bone/80 hover:border-bone/60'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {err ? (
                <p className="mono-sm mt-3 text-maglt" role="alert">
                  Choose a size to reserve this piece.
                </p>
              ) : null}
            </div>

            <button
              onClick={() => {
                if (!size) {
                  setErr(true)
                  return
                }
                onAdd(product, size)
              }}
              className="mono-sm mt-6 w-full bg-bone px-6 py-4 text-ink transition-colors hover:bg-mag hover:text-white"
            >
              Reserve for a fitting
            </button>

            <p className="mono-sm mt-4 text-bonedim">
              Concept house. Nothing is charged, nothing ships. The atelier confirms by email.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
