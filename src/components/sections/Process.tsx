import { processSteps } from '../../data/content'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Process() {
  return (
    <section id="process" className="section-pad relative border-t border-white/[0.06] bg-ink-soft/40">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Process"
          title={
            <>
              From Concept
              <br />
              <span className="text-white/40">to Launch.</span>
            </>
          }
          description="A clear, five-step process — so you always know where the project stands and what happens next."
        />

        {/* Desktop timeline */}
        <div className="relative hidden lg:block">
          <div
            className="absolute left-[23px] right-[23px] top-[23px] h-px bg-gradient-to-r from-brand/50 via-white/15 to-white/[0.06]"
            aria-hidden="true"
          />
          <ol className="grid grid-cols-5 gap-5">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              const isLast = index === processSteps.length - 1
              return (
                <Reveal key={step.number} delay={index * 0.07} amount={0.3}>
                  <li className="group relative">
                    <span
                      className={cn(
                        'relative z-10 grid h-12 w-12 place-items-center rounded-full border transition-colors duration-300',
                        isLast
                          ? 'border-brand bg-brand text-ink'
                          : 'border-white/10 bg-ink text-brand group-hover:border-brand/50',
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div className="mt-7 pr-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand/70">
                        Step {step.number}
                      </span>
                      <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.01em] text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.description}</p>
                      <span className="mt-4 block border-t border-white/[0.07] pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
                        {step.meta}
                      </span>
                    </div>
                  </li>
                </Reveal>
              )
            })}
          </ol>
        </div>

        {/* Mobile / tablet timeline */}
        <ol className="relative space-y-9 lg:hidden">
          <span
            className="absolute bottom-3 left-5 top-3 w-px bg-gradient-to-b from-brand/50 via-white/10 to-transparent"
            aria-hidden="true"
          />
          {processSteps.map((step) => {
            const Icon = step.icon
            const isLast = step.number === '05'
            return (
              <li key={step.number} className="relative pl-16">
                <span
                  className={cn(
                    'absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border bg-ink',
                    isLast ? 'border-brand bg-brand text-ink' : 'border-white/10 text-brand',
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand/70">
                  Step {step.number}
                </span>
                <h3 className="mt-1.5 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.description}</p>
                <span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
                  {step.meta}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

