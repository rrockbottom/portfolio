import { ArrowUpRight, Quote } from 'lucide-react'
import { testimonials } from '../../data/content'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Testimonials"
          title={
            <>
              What Our
              <br />
              <span className="text-white/40">Clients Say.</span>
            </>
          }
          description="Real words from real clients — published only with permission. No invented reviews, no borrowed stars."
        />

        {testimonials.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Reveal key={`${testimonial.name}-${testimonial.quote.slice(0, 12)}`} className="h-full">
                <figure className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-panel/50 p-6">
                  <Quote className="h-6 w-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 text-[14px] leading-relaxed text-white/75">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-white/[0.07] pt-4">
                    <p className="text-[13px] font-medium text-white">{testimonial.name}</p>
                    <p className="mt-0.5 text-[11.5px] text-white/40">
                      {testimonial.role}
                      {testimonial.company ? ` · ${testimonial.company}` : ''}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[linear-gradient(140deg,#1b1b1b_0%,#141414_55%,#111111_100%)] px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)]" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/[0.09] blur-3xl" aria-hidden="true" />

              <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                <div>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-brand">
                    <Quote className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.2em] text-brand/70">
                    An empty frame, for now
                  </p>
                  <p className="mt-4 max-w-sm font-display text-[24px] font-medium leading-[1.25] tracking-[-0.025em] text-white sm:text-[28px]">
                    Be our first story.
                  </p>
                  <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted">
                    Every honest business starts somewhere. Yours could be the first project we get
                    to write about here.
                  </p>
                </div>

                <div className="flex flex-col justify-between border-white/[0.08] lg:border-l lg:pl-12">
                  <blockquote>
                    <p className="font-display text-[21px] font-medium leading-[1.4] tracking-[-0.02em] text-white/90 sm:text-[25px]">
                      “We would rather leave this space empty than fill it with words that aren’t
                      real.”
                    </p>
                    <footer className="mt-5 flex items-center gap-3">
                      <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                        ROCKBOTTOM — The Studio
                      </span>
                    </footer>
                  </blockquote>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href="#contact">
                      Become our first client
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </ButtonLink>
                    <ButtonLink href="#work" variant="secondary">
                      See our work
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
