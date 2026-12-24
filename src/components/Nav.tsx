import { useEffect, useState } from 'react'
import { Menu, X, Heart, ShoppingBag } from './icons'
import Wordmark from './Wordmark'

type Props = {
  bagCount: number
  wishCount: number
  onOpenBag: () => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
}

const LINKS: [string, string, string][] = [
  ['01', 'Manifesto', '#manifesto'],
  ['02', 'The Cut', '#cut'],
  ['03', 'Campaign', '#campaign'],
  ['04', 'Collection', '#collection'],
  ['05', 'Lookbook', '#lookbook'],
  ['06', 'Atelier', '#fitting'],
]

export default function Nav({ bagCount, wishCount, onOpenBag, menuOpen, setMenuOpen }: Props) {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setMenuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid ? 'bg-ink/90 backdrop-blur-md border-b border-bone/10' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 md:h-20 md:px-10">
          <a href="#top" className="text-[1.35rem] leading-none text-bone md:text-[1.6rem]" aria-label="SÉVER, home">
            <Wordmark />
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {LINKS.map(([num, label, href]) => (
              <a
                key={href}
                href={href}
                className="mono-sm text-bone/70 transition-colors hover:text-bone"
              >
                <span className="mr-2 text-mag/80">{num}</span>
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <span className="mono-sm hidden items-center gap-2 text-bone/60 sm:flex" aria-label={`Wishlist, ${wishCount} pieces`}>
              <Heart size={14} strokeWidth={1.5} className={wishCount ? 'fill-mag text-mag' : ''} />
              {wishCount}
            </span>
            <button
              onClick={onOpenBag}
              className="flex min-h-[44px] items-center gap-2 px-2 mono-sm text-bone/80 transition-colors hover:text-bone"
              aria-label={`Open bag, ${bagCount} pieces`}
            >
              <ShoppingBag size={15} strokeWidth={1.5} />
              <span className="hidden sm:inline">Bag</span> ({bagCount})
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center text-bone md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      {/* full screen menu */}
      <div
        className={`fixed inset-0 z-[70] bg-ink transition-opacity duration-500 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="flex h-16 items-center justify-between px-5">
          <span className="text-[1.35rem] leading-none text-bone">
            <Wordmark />
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="flex h-11 w-11 items-center justify-center text-bone"
            aria-label="Close menu"
          >
            <X size={22} strokeWidth={1.4} />
          </button>
        </div>
        <nav className="mt-6 flex flex-col px-5" aria-label="Menu">
          {LINKS.map(([num, label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline gap-4 border-b border-bone/10 py-5"
            >
              <span className="mono-sm text-mag">{num}</span>
              <span className="display text-[2.6rem] leading-none">{label}</span>
            </a>
          ))}
        </nav>
        <div className="mt-8 px-5">
          <p className="mono-sm text-bonedim">Issue 01 — The First Cut</p>
          <p className="body-copy mt-3 max-w-[30ch] text-sm">
            SÉVER is a concept house. Nothing here is for sale; every piece is reserved for a private fitting.
          </p>
        </div>
      </div>
    </>
  )
}
