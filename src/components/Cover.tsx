import Wordmark from './Wordmark'

const MARQUEE = [
  'Cut on the diagonal',
  'Issue 01',
  'Six pieces',
  'No season, no restock',
  'Private fittings only',
  'Wool · Silk · Leather · Chrome',
]

export default function Cover() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col">
      {/* photography */}
      <div className="relative min-h-[60svh] flex-1 overflow-hidden md:absolute md:inset-0">
        <img
          data-hero-img
          src="images/cover.jpg"
          alt="Studio portrait in black and white: a model in a graphic striped coat, hard light from one side, dark ground."
          className="absolute inset-0 h-full w-full object-cover object-[58%_28%] md:object-[62%_22%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60 md:bg-gradient-to-r md:from-ink md:via-ink/45 md:to-transparent" />
      </div>

      {/* type */}
      <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-0 md:mt-auto md:px-10">
        <div className="mx-auto w-full max-w-page">
          <div className="flex items-start justify-between pb-6 md:pb-10">
            <p className="mono text-bone/70" data-hero-fade>
              Issue 01 — The First Cut
            </p>
            <p className="mono hidden text-bone/50 md:block" data-hero-fade>
              AW 26 · Concept house
            </p>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="w-full">
              <h1 className="text-bone" data-hero-line>
                <span className="block overflow-hidden">
                  <Wordmark className="text-[clamp(3.6rem,19.5vw,17.5rem)]" />
                </span>
              </h1>
              <div className="mt-5 h-px w-full origin-left bg-mag" data-hero-rule />
              <div className="mt-5 flex flex-col justify-between gap-5 pb-8 sm:flex-row sm:items-end">
                <p className="display-i max-w-[24ch] text-[clamp(1.15rem,2.4vw,1.7rem)] text-bone/90" data-hero-fade>
                  Six pieces, one diagonal. Cut once, never adjusted.
                </p>
                <div className="flex items-center gap-6" data-hero-fade>
                  <a href="#collection" className="mono-sm link-u text-bone">
                    Enter the collection
                  </a>
                  <a href="#manifesto" className="mono-sm text-bonedim" aria-label="Scroll to manifesto">
                    Scroll ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="relative z-10 border-y border-bone/15 bg-ink/70 backdrop-blur-sm">
        <div className="marquee py-3">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
                {MARQUEE.map((t) => (
                  <span key={t} className="mono-sm flex items-center whitespace-nowrap px-6 text-bone/60">
                    {t}
                    <span className="ml-6 inline-block h-1 w-1 rotate-45 bg-mag" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
