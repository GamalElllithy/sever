import Wordmark from './Wordmark'

const INDEX: [string, string][] = [
  ['01', 'Manifesto'],
  ['02', 'The Cut'],
  ['03', 'Campaign'],
  ['04', 'Collection'],
  ['05', 'Lookbook'],
  ['06', 'Atelier'],
]

const HREFS: Record<string, string> = {
  '01': '#manifesto',
  '02': '#cut',
  '03': '#campaign',
  '04': '#collection',
  '05': '#lookbook',
  '06': '#fitting',
}

export default function Footer() {
  return (
    <footer className="relative border-t border-bone/15 px-5 pb-10 pt-16 md:px-10 md:pt-24">
      <div className="mx-auto max-w-page">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <p className="mono-sm text-mag">Issue 01 — The First Cut</p>
            <p className="display mt-4 max-w-[22ch] text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
              Six pieces. One diagonal.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2" aria-label="Index">
            {INDEX.map(([num, label]) => (
              <a
                key={num}
                href={HREFS[num]}
                className="mono-sm flex items-baseline gap-3 py-1 text-bone/70 hover:text-bone"
              >
                <span className="text-mag/80">{num}</span>
                {label}
              </a>
            ))}
          </nav>

          <div className="max-w-[34ch]">
            <p className="mono-sm text-bone/70">Credits</p>
            <p className="body-copy mt-3 text-[0.78rem] leading-relaxed">
              Photography licensed from Pexels contributors under the Pexels Licence, used here as
              concept imagery — not the house's own campaign. Type: Instrument Serif, Instrument
              Sans and DM Mono (SIL OFL). SÉVER is a fictional house: no real products, prices or
              appointments.
            </p>
          </div>
        </div>

        <div className="mt-14 overflow-hidden md:mt-20">
          <div className="flex items-end justify-between">
            <Wordmark className="text-[clamp(3.5rem,17.5vw,14.5rem)] text-bone/95" />
            <a href="#top" className="mono-sm mb-4 hidden text-bonedim hover:text-bone md:block">
              Top ↑
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-bone/12 pt-5 sm:flex-row">
          <p className="mono-sm text-bonedim">© 2026 SÉVER — concept house</p>
          <p className="mono-sm text-bonedim">Built in Cairo · Issue 01</p>
        </div>
      </div>
    </footer>
  )
}
