import { useState } from 'react'
import SectionHead from './SectionHead'
import Mask from './Mask'

type Errors = { name?: string; email?: string; date?: string }

export default function Fitting() {
  const [form, setForm] = useState({ name: '', email: '', date: '', city: '', note: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Errors = {}
    if (form.name.trim().length < 2) err.name = 'Tell the atelier your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'That email looks incomplete.'
    if (!form.date) err.date = 'Choose a date.'
    setErrors(err)
    if (Object.keys(err).length === 0) setDone(true)
  }

  const field =
    'mt-2 w-full border-b border-bone/25 bg-transparent py-3 text-bone outline-none transition-colors placeholder:text-bonedim/60 focus:border-mag'

  return (
    <section id="fitting" className="relative border-t border-bone/15 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-page">
        <SectionHead num="07" label="Atelier" note="Private fittings, by appointment" />

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <h2 className="display text-[clamp(2.4rem,5.4vw,4.4rem)]">
              <Mask>Reserve</Mask>
              <Mask>a fitting.</Mask>
            </h2>
            <p className="body-copy mt-6 max-w-[38ch]">
              Two fittings per piece: the first in toile, the second in cloth. Bring nothing but the
              date — measurements are taken once and kept.
            </p>

            <div className="mt-10 plate" data-reveal>
              <div className="overflow-hidden clip-c bg-ink2">
                <img
                  src="images/studio-01.jpg"
                  alt="Two stylists working on a model in a bright studio, rails of clothes behind."
                  loading="lazy"
                  className="h-full w-full object-cover aspect-[16/10]"
                />
              </div>
              <p className="mono-sm mt-3 text-bonedim">The studio, before a first fitting.</p>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            {done ? (
              <div className="border border-bone/20 p-6 md:p-8" role="status">
                <p className="mono-sm text-mag">Request noted</p>
                <p className="display mt-4 text-3xl leading-tight">
                  Thank you, {form.name.split(' ')[0]}.
                </p>
                <p className="body-copy mt-4 text-sm">
                  This is a concept house, so no appointment has actually been booked and no email
                  has been sent. On a live house, the atelier would reply within two working days.
                </p>
                <button
                  onClick={() => {
                    setDone(false)
                    setForm({ name: '', email: '', date: '', city: '', note: '' })
                  }}
                  className="mono-sm mt-6 border-b border-bone/40 pb-1 text-bone hover:border-mag hover:text-maglt"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mono-sm text-bone/70" htmlFor="f-name">
                      Name
                    </label>
                    <input
                      id="f-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={field}
                      placeholder="Full name"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name ? <p className="mono-sm mt-2 text-maglt">{errors.name}</p> : null}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mono-sm text-bone/70" htmlFor="f-email">
                      Email
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={field}
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email ? <p className="mono-sm mt-2 text-maglt">{errors.email}</p> : null}
                  </div>

                  <div>
                    <label className="mono-sm text-bone/70" htmlFor="f-date">
                      Date
                    </label>
                    <input
                      id="f-date"
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className={`${field} [color-scheme:dark]`}
                      aria-invalid={!!errors.date}
                    />
                    {errors.date ? <p className="mono-sm mt-2 text-maglt">{errors.date}</p> : null}
                  </div>

                  <div>
                    <label className="mono-sm text-bone/70" htmlFor="f-city">
                      City
                    </label>
                    <input
                      id="f-city"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={field}
                      placeholder="Optional"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mono-sm text-bone/70" htmlFor="f-note">
                      The piece
                    </label>
                    <textarea
                      id="f-note"
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      rows={3}
                      className={`${field} resize-none`}
                      placeholder="Which cut are you asking about?"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mono-sm mt-8 w-full bg-bone px-6 py-4 text-ink transition-colors hover:bg-mag hover:text-white"
                >
                  Request the fitting
                </button>
                <p className="mono-sm mt-4 text-bonedim">
                  Concept site — the form validates and confirms, but sends nothing.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
