import SectionHead from './SectionHead'
import { CAMPAIGN } from '../data'

export default function Campaign() {
  return (
    <section id="campaign" className="relative">
      <div className="px-5 md:px-10">
        <div className="mx-auto max-w-page py-20 md:py-32">
          <SectionHead num="03" label="Campaign" note="Issue 01, plates 01–05" />
          <div className="mt-8 flex flex-col justify-between gap-6 md:mt-10 md:flex-row md:items-end">
            <h2 className="display max-w-[18ch] text-[clamp(2.8rem,6.8vw,5.8rem)]">
              Shot at the edge <em className="display-i text-maglt">of the walk.</em>
            </h2>
            <p className="body-copy max-w-[34ch] text-sm" data-reveal>
              Five plates from the room: the last second backstage, the first second on the runway,
              and the light that sits between them.
            </p>
          </div>
        </div>
      </div>

      {/* full bleed plate */}
      <figure className="plate relative h-[70svh] w-full overflow-hidden md:h-[92svh]" data-parallax>
        <img
          src="images/campaign-02.jpg"
          alt="Wide view of a runway hall: a model walking between tall dried-grass installations, lights above."
          loading="lazy"
          className="absolute inset-0 h-[116%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/30" />
        <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-6 md:px-10 md:pb-8">
          <div className="mx-auto flex max-w-page items-end justify-between gap-6">
            <div>
              <p className="mono-sm text-bone/70">Plate 00 — Hall</p>
              <p className="display mt-2 text-[clamp(1.4rem,3vw,2.4rem)]">The room before the walk.</p>
            </div>
            <p className="mono-sm hidden text-bone/50 sm:block">ISO 1600 · 35mm</p>
          </div>
        </figcaption>
      </figure>

      {/* grid of plates */}
      <div className="mx-auto max-w-page px-5 py-14 md:px-10 md:py-24">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <figure className="plate md:-ml-8 md:col-span-8" data-reveal>
            <div className="overflow-hidden bg-ink2 clip-c">
              <img
                src={CAMPAIGN[0].src}
                alt="Runway: a model in a pleated column dress and a circular halo headpiece, red seating behind."
                loading="lazy"
                className="h-full w-full object-cover aspect-[4/5]"
              />
            </div>
            <figcaption className="mono-sm mt-3 flex justify-between text-bonedim">
              <span>
                {CAMPAIGN[0].num} — {CAMPAIGN[0].title}
              </span>
              <span>{CAMPAIGN[0].cap}</span>
            </figcaption>
          </figure>

          <figure className="plate md:col-span-5 md:mt-44" data-reveal>
            <div className="overflow-hidden bg-ink2">
              <img
                src={CAMPAIGN[1].src}
                alt="Runway: a model in a lilac ruffled mini dress and platform shoes, dark theatre behind."
                loading="lazy"
                className="h-full w-full object-cover aspect-[3/4]"
              />
            </div>
            <figcaption className="mono-sm mt-3 flex justify-between text-bonedim">
              <span>
                {CAMPAIGN[1].num} — {CAMPAIGN[1].title}
              </span>
              <span>{CAMPAIGN[1].cap}</span>
            </figcaption>
          </figure>

          <figure className="plate md:col-span-5" data-reveal>
            <div className="overflow-hidden bg-ink2">
              <img
                src={CAMPAIGN[4].src}
                alt="Backstage corridor at night: a model in a long black gown under warm practical lights."
                loading="lazy"
                className="h-full w-full object-cover aspect-[3/4]"
              />
            </div>
            <figcaption className="mono-sm mt-3 flex justify-between text-bonedim">
              <span>
                {CAMPAIGN[4].num} — {CAMPAIGN[4].title}
              </span>
              <span>{CAMPAIGN[4].cap}</span>
            </figcaption>
          </figure>

          <figure className="plate md:col-span-6 md:col-start-7 md:mt-20" data-reveal>
            <div className="overflow-hidden bg-ink2 clip-b">
              <img
                src={CAMPAIGN[3].src}
                alt="Backstage: models in evening wear being dressed in front of a mirror wall."
                loading="lazy"
                className="h-full w-full object-cover aspect-[4/5]"
              />
            </div>
            <figcaption className="mono-sm mt-3 flex justify-between text-bonedim">
              <span>
                {CAMPAIGN[3].num} — {CAMPAIGN[3].title}
              </span>
              <span>{CAMPAIGN[3].cap}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
