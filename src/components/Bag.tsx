import { useEffect } from 'react'
import { X, Minus, Plus } from './icons'
import { PRODUCTS, type CartItem } from '../data'

type Props = {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onQty: (id: number, size: string, delta: number) => void
  onRemove: (id: number, size: string) => void
}

export default function Bag({ open, items, onClose, onQty, onRemove }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const subtotal = items.reduce((sum, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id)
    return sum + (p ? p.price * i.qty : 0)
  }, 0)

  return (
    <div className={`fixed inset-0 z-[76] ${open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-ink/80 backdrop-blur-sm transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Reservation bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col border-l border-bone/15 bg-ink2 transition-transform duration-500 ease-cut ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-bone/15 px-6 py-5">
          <p className="mono text-bone">Reservations ({items.length})</p>
          <button onClick={onClose} className="flex h-10 w-10 items-center justify-center text-bone/70 hover:text-bone" aria-label="Close bag">
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <p className="body-copy mt-10 text-sm text-bonedim">
              Nothing reserved yet. Choose a piece from the cut list and pick a size.
            </p>
          ) : (
            <ul>
              {items.map((i) => {
                const p = PRODUCTS.find((x) => x.id === i.id)
                if (!p) return null
                return (
                  <li key={`${i.id}-${i.size}`} className="flex gap-4 border-b border-bone/10 py-5">
                    <img src={p.img} alt="" className="h-24 w-20 shrink-0 object-cover" loading="lazy" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="display text-xl leading-none">{p.name}</p>
                          <p className="mono-sm mt-2 text-bonedim">Size {i.size}</p>
                        </div>
                        <p className="mono-sm text-bone">€{(p.price * i.qty).toLocaleString('en-US')}</p>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex items-center border border-bone/20">
                          <button
                            onClick={() => onQty(i.id, i.size, -1)}
                            className="flex h-8 w-8 items-center justify-center text-bone/70 hover:text-bone"
                            aria-label={`Decrease ${p.name}`}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="mono-sm w-6 text-center text-bone">{i.qty}</span>
                          <button
                            onClick={() => onQty(i.id, i.size, 1)}
                            className="flex h-8 w-8 items-center justify-center text-bone/70 hover:text-bone"
                            aria-label={`Increase ${p.name}`}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemove(i.id, i.size)}
                          className="mono-sm text-bonedim hover:text-maglt"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-bone/15 px-6 py-5">
          <div className="flex items-baseline justify-between">
            <span className="mono text-bone/70">Total</span>
            <span className="display text-3xl">€{subtotal.toLocaleString('en-US')}</span>
          </div>
          <p className="mono-sm mt-3 text-bonedim">
            Concept house — this total is part of the design, not an invoice.
          </p>
          <a
            href="#fitting"
            onClick={onClose}
            className="mono-sm mt-4 block bg-bone px-6 py-4 text-center text-ink transition-colors hover:bg-mag hover:text-white"
          >
            Request the fitting
          </a>
        </div>
      </aside>
    </div>
  )
}
