import SectionHead from './SectionHead'
import Mask from './Mask'

const STEPS: [string, string][] = [
  ['01', 'Chalk'],
  ['02', 'Rule'],
  ['03', 'Shears'],
  ['04', 'One seam'],
]

export default function Atelier() {
  return (
    <section id="cut" className="relative px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-page">
        <SectionHead num="02" label="The Cut" note="Atelier, first fitting" />

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <figure className="plate" data-unveil>
              <div className="overflow-hidden clip-c bg-ink2">
                <img
                  src="images/atelier-01.jpg"
                  alt="Hands marking and cutting black wool on a workbench with shears and pins."
                  loading="lazy"
                  className="h-full w-full object-cover aspect-[4/3]"
                />
              </div>
              <figcaption className="mono-sm mt-3 flex justify-between text-bonedim">
                <span>Fig. 02 — Chalk, steel rule, black wool</span>
                <span>Atelier</span>
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-4 md:col-start-9 md:pt-6">
            <h2 className="display text-[clamp(2.1rem,4.6vw,3.6rem)]">
              <Mask>One line.</Mask>
              <Mask>Then the</Mask>
              <Mask>whole garment.</Mask>
            </h2>
            <p className="body-copy mt-6" data-reveal>
              The cut is made flat, on a table, before a single stitch exists. Chalk first, then the
              steel rule, then the shears. Everything after that is a consequence: where the fabric
              falls, where the lining shows, where the body is left alone.
            </p>
            <ol className="mt-8">
              {STEPS.map(([num, label]) => (
                <li key={num} className="flex items-baseline gap-5 border-t border-bone/12 py-3">
                  <span className="mono-sm text-mag">{num}</span>
                  <span className="mono-sm text-bone/80">{label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* three details */}
        <div className="mt-14 grid grid-cols-2 gap-4 md:mt-20 md:grid-cols-3 md:gap-6">
          {[
            ['images/atelier-02.jpg', 'Chalk and tape on black fabric.', 'Fig. 03 — Marking'],
            ['images/atelier-03.jpg', 'A garment being pinned onto a dress form.', 'Fig. 04 — Toile'],
            ['images/atelier-04.jpg', 'Shears, chalk and a spool on a workbench.', 'Fig. 05 — Bench'],
          ].map(([src, alt, cap], i) => (
            <figure key={src} className={`plate ${i === 2 ? 'col-span-2 md:col-span-1' : ''}`} data-reveal>
              <div className="overflow-hidden bg-ink2">
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${i === 2 ? 'aspect-[16/10] md:aspect-[3/4]' : 'aspect-[3/4]'}`}
                />
              </div>
              <figcaption className="mono-sm mt-3 text-bonedim">{cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
