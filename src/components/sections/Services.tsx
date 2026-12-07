import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '../../data/services'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Services({ onQuote }: { onQuote: (service: string) => void }) {
  return (
    <section id="services" className="section-pad relative scroll-mt-20 border-t border-white/[0.06] bg-ink-soft/40">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title={
            <>
              What We <span className="text-white/40">Build.</span>
            </>
          }
          description="From your first online presence to a complete digital business platform, we build solutions designed around your goals."
        />

        <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.id} delay={(index % 3) * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-panel/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-panel hover:shadow-lift sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand/20 bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.15em] text-white/25">
                      /{service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[21px] font-semibold leading-tight tracking-[-0.015em] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{service.description}</p>

                  <ul className="mt-5 space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[12.5px] text-white/55">
                        <Check className="mt-[3px] h-3 w-3 shrink-0 text-brand/80" strokeWidth={2.5} aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/[0.07] pt-5">
                    <div className="pt-1">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                        {service.price === null ? 'Pricing' : 'Starting at'}
                      </span>
                      <p className="mt-1 font-display text-[17px] font-semibold text-white">
                        {service.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuote(service.formValue)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-[11.5px] font-medium text-white/70 transition-all duration-300 hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
                    >
                      Learn more
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8">
          <p className="text-center text-[13px] text-white/40">
            Need something outside this list?{' '}
            <a
              href="#contact"
              className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-light"
            >
              Tell us what you have in mind
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}

