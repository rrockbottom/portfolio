import { ArrowUpRight, Check, Info } from 'lucide-react'
import { packageNote, pricingPackages } from '../../data/pricing'
import { cn } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const formatINR = (value: number) => `₹${value.toLocaleString('en-IN')}`

export function Pricing({ onQuote }: { onQuote: (service: string) => void }) {
  const mainPackages = pricingPackages.filter(
    (pkg) => pkg.id === 'ecommerce' || pkg.id === 'business',
  )
  const otherPackages = pricingPackages.filter(
    (pkg) => pkg.id !== 'ecommerce' && pkg.id !== 'business',
  )

  return (
    <section id="pricing" className="section-pad relative scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Pricing"
          title={
            <>
              Transparent Pricing.
              <br />
              <span className="text-white/40">Powerful Results.</span>
            </>
          }
          description="Professional websites without unnecessary complexity. Development and maintenance are shown separately — no hidden add-ons."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {mainPackages.map((pkg, index) => {
            const featured = index === 0
            return (
              <Reveal key={pkg.id} delay={index * 0.08} className="h-full">
                <article
                  className={cn(
                    'relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 sm:p-8',
                    featured
                      ? 'border-brand/30 bg-[linear-gradient(155deg,#251a12_0%,#1a1a1a_42%,#171717_100%)]'
                      : 'border-white/[0.09] bg-panel/60',
                  )}
                >
                  {featured ? (
                    <div
                      className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-brand/15 blur-3xl"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand/80">
                        Package 0{index + 1}
                      </span>
                      <h3 className="mt-3 text-[23px] font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
                        {pkg.description}
                      </p>
                    </div>
                    {featured ? (
                      <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-brand sm:inline-flex">
                        <span className="h-1 w-1 rounded-full bg-brand" />
                        Full build
                      </span>
                    ) : null}
                  </div>

                  <div className="relative mt-7 space-y-3 border-y border-white/[0.09] py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-[13px] text-white/80">Development</p>
                        <p className="mt-0.5 text-[11px] text-white/35">One-time build cost</p>
                      </div>
                      <span className="font-display text-lg font-medium text-white">
                        {pkg.development !== null ? formatINR(pkg.development) : '—'}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-[13px] text-white/80">{pkg.maintenanceLabel}</p>
                        <p className="mt-0.5 text-[11px] text-white/35">Included support period</p>
                      </div>
                      <span className="font-display text-lg font-medium text-white">
                        {pkg.maintenance !== null ? formatINR(pkg.maintenance) : '—'}
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand/80">
                        Initial total
                      </p>
                      <p className="mt-1 text-[11px] text-white/35">Development + first six months</p>
                    </div>
                    <p className="font-display text-[32px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[38px]">
                      {pkg.initialTotal !== null ? formatINR(pkg.initialTotal) : '—'}
                    </p>
                  </div>

                  <ul className="relative mt-6 space-y-2.5">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[12.5px] text-white/60">
                        <Check className="mt-[3px] h-3 w-3 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => onQuote(pkg.formValue)}
                      className={cn(
                        'group inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-semibold transition-all duration-300',
                        featured
                          ? 'bg-brand text-ink hover:bg-brand-light'
                          : 'border border-white/15 bg-white/[0.03] text-white hover:border-brand/40 hover:bg-brand/10 hover:text-brand',
                      )}
                    >
                      Get Your Free Quote
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                    <p className="mt-3 text-center text-[10.5px] text-white/30">
                      Scope and final price confirmed before work starts.
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {otherPackages.map((pkg, index) => (
            <Reveal key={pkg.id} delay={(index % 4) * 0.05} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-panel/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-panel">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand/60">
                    Package 0{index + 3}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/20 transition-colors group-hover:text-brand" />
                </div>
                <h3 className="mt-4 text-[17px] font-semibold leading-snug text-white">{pkg.name}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-white/50">{pkg.description}</p>

                <div className="mt-auto pt-5">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/30">
                    {pkg.custom ? 'Pricing' : 'Starting from'}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-white">
                    {pkg.custom ? 'Custom quotation' : pkg.fromOnly ? formatINR(pkg.fromOnly) : '—'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onQuote(pkg.formValue)}
                    className="mt-3 inline-flex w-full items-center justify-between rounded-lg border border-white/[0.08] px-3 py-2 text-[11.5px] font-medium text-white/55 transition-colors hover:border-brand/30 hover:text-brand"
                  >
                    Enquire
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
            <p className="text-[12.5px] leading-relaxed text-white/45">{packageNote}</p>
          </div>
        </Reveal>

        <Reveal className="mt-5">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[linear-gradient(120deg,#1c1c1c,#151515)] px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="font-display text-lg font-medium text-white">
                Need a custom solution?
              </p>
              <p className="mt-1 text-[13px] text-muted">
                Contact us for a personalised quotation.
              </p>
            </div>
            <ButtonLink href="#contact" variant="secondary" className="shrink-0">
              Get Your Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
