import SectionHead from './SectionHead'

const MATERIALS: [string, string, string][] = [
  ['images/mat-01.jpg', 'Wool', 'Black, dense, holds a crease'],
  ['images/mat-02.jpg', 'Silk', 'Bone, cut on the bias'],
  ['images/mat-03.jpg', 'Lining', 'Grey, hidden entirely'],
  ['images/mat-04.jpg', 'Cotton', 'Cream, unlined'],
]

export default function Materials() {
  return (
    <section className="relative px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-page">
        <SectionHead num="06" label="Material" note="Four of the house's fabrics" />
        <div className="mt-8 flex flex-col justify-between gap-6 md:mt-10 md:flex-row md:items-end">
          <h2 className="display max-w-[22ch] text-[clamp(2.4rem,5.8vw,4.8rem)]">
            Four materials. <em className="display-i text-maglt">Nothing decorative.</em>
          </h2>
          <p className="body-copy max-w-[34ch] text-sm">
            Wool for structure, silk for the flash inside the cut, cotton for the pieces that have to
            be worn hard.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:mt-16 md:grid-cols-4 md:gap-6">
          {MATERIALS.map(([src, name, note], i) => (
            <figure key={src} className="plate" data-reveal>
              <div className="overflow-hidden bg-ink2">
                <img
                  src={src}
                  alt={`${name} — ${note}.`}
                  loading="lazy"
                  className={`h-full w-full object-cover ${i % 2 ? 'aspect-[3/4] md:mt-10' : 'aspect-[3/4]'}`}
                />
              </div>
              <figcaption className="mt-3">
                <p className="display text-xl leading-none">{name}</p>
                <p className="mono-sm mt-2 text-bonedim">{note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
