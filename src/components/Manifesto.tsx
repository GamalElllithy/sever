import SectionHead from './SectionHead'
import Mask from './Mask'

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-page">
        <SectionHead num="01" label="Manifesto" note="Written for Issue 01, Cairo" />

        <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          <h2 className="display relative z-10 text-[clamp(3rem,8.8vw,7.6rem)] leading-[0.88] md:col-span-8">
            <Mask>We do not</Mask>
            <Mask>decorate.</Mask>
            <Mask>
              We <em className="display-i text-maglt">cut.</em>
            </Mask>
          </h2>

          <div className="md:col-span-4 md:col-start-9 md:pt-4">
            <p className="body-copy" data-reveal>
              Every SÉVER piece begins as one diagonal drawn on paper. The shoulder is architecture,
              the closure is a single decision. What the cut removes is the design; what is left has
              to hold on its own.
            </p>
            <p className="body-copy mt-5" data-reveal>
              Six pieces per issue. No season, no restock, no second colourway. Each one is reserved
              for a private fitting — nothing is sold online.
            </p>
          </div>
        </div>

        {/* portrait + pull quote */}
        <div className="mt-16 grid items-end gap-8 md:mt-28 md:grid-cols-12">
          <figure className="plate md:-ml-8 md:col-span-5" data-unveil>
            <div className="overflow-hidden clip-a bg-ink2">
              <img
                src="images/portrait-plinth.jpg"
                alt="Black and white portrait: a model resting against a pale plinth, dark studio ground."
                loading="lazy"
                className="h-full w-full object-cover aspect-[4/5]"
              />
            </div>
            <figcaption className="mono-sm mt-3 flex justify-between text-bonedim">
              <span>Fig. 01 — Plinth</span>
              <span>Studio, one light</span>
            </figcaption>
          </figure>

          <div className="md:col-span-6 md:col-start-7 md:-mt-16">
            <p className="display text-[clamp(1.6rem,3.4vw,2.9rem)] leading-[1.08]">
              <span className="text-bonedim">“</span>A garment that needs a belt, a brooch and a
              stylist has not been cut. It has been covered.
              <span className="text-bonedim">”</span>
            </p>
            <div className="mt-6 hair" />
            <p className="mono-sm mt-4 text-bonedim">House note — Issue 01, page 04</p>
          </div>
        </div>
      </div>
    </section>
  )
}
