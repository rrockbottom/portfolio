export function Marquee() {
  const items = [
    'E-commerce',
    'Business Websites',
    'Personal Portfolios',
    'Landing Pages',
    'Website Redesign',
    'Maintenance',
  ]

  return (
    <section className="relative overflow-hidden border-y border-white/[0.08] bg-ink-soft/60 py-5" aria-label="Services overview">
      <div className="mask-fade-x">
        <div className="flex w-max animate-marquee items-center gap-0 will-change-transform hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {items.map((item) => (
                <div key={`${copy}-${item}`} className="flex items-center">
                  <span className="whitespace-nowrap px-6 font-display text-[13px] font-medium uppercase tracking-[0.14em] text-white/55 sm:px-8 sm:text-sm">
                    {item}
                  </span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                </div>
              ))}
              <span className="whitespace-nowrap px-6 font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-brand sm:px-8 sm:text-sm">
                We Build. You Grow.
              </span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">We build e-commerce sites, business websites, portfolios, landing pages and redesigns.</span>
    </section>
  )
}
