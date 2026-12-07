import { ArrowUpRight } from 'lucide-react'
import { values } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyUs() {
  return (
    <section id="why" className="section-pad relative border-t border-white/[0.06] bg-ink-soft/40">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Why ROCKBOTTOM"
          title={
            <>
              Why Work
              <br />
              <span className="text-white/40">With Us?</span>
            </>
          }
          description="A small team, a clear process and a website built around your business — not around a template."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Reveal key={value.title} delay={(index % 3) * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-panel/45 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-panel sm:p-7">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/[0.06] blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-brand transition-colors duration-300 group-hover:border-brand/30 group-hover:bg-brand/10">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[17px] font-semibold tracking-[-0.01em] text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{value.description}</p>
                  <span className="mt-auto pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-white/15">
                    /{String(index + 1).padStart(2, '0')}
                  </span>
                </article>
              </Reveal>
            )
          })}

          <Reveal delay={0.12} className="h-full">
            <a
              href="#contact"
              className="group flex h-full flex-col justify-between rounded-2xl border border-brand/25 bg-[linear-gradient(150deg,rgba(255,106,26,0.14),rgba(255,106,26,0.03)_55%,rgba(255,255,255,0.01))] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 sm:p-7"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-brand">
                  <span className="h-1 w-1 rounded-full bg-brand" />
                  Next step
                </span>
                <h3 className="mt-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-white">
                  Have a project
                  <br />
                  in mind?
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-white/55">
                  Tell us what you are building. We will reply with honest advice and a clear quote.
                </p>
              </div>
              <span className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-[12px] font-medium text-brand">
                Start the conversation
                <span className="grid h-8 w-8 place-items-center rounded-full border border-brand/30 bg-brand/10 transition-colors group-hover:bg-brand group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

