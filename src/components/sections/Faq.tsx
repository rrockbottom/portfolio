import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { faqs } from '../../data/faqs'
import { cn } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()

  return (
    <section id="faq" className="section-pad relative border-t border-white/[0.06] bg-ink-soft/40">
      <div className="container-x">
        <SectionHeading
          index="08"
          eyebrow="FAQ"
          title={
            <>
              Questions,
              <br />
              <span className="text-white/40">Answered.</span>
            </>
          }
          description="The details people usually ask about before starting a project. If yours isn’t here, ask us directly."
        />

        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <Reveal>
            <aside className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-white/[0.08] bg-panel/50 p-6 sm:p-7">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand/70">
                  Still unsure?
                </span>
                <h3 className="mt-4 font-display text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-white">
                  Ask a direct question.
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  No sales team, no scripts. A short message reaches the two developers who will
                  actually build your website.
                </p>
                <ButtonLink href="#contact" className="mt-6 w-full">
                  Send your question
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </ButtonLink>
                <p className="mt-3 text-center text-[10.5px] text-white/30">
                  No obligation. No pushy follow-ups.
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5">
                <p className="text-[11.5px] leading-relaxed text-white/35">
                  Every quote is based on your actual scope. If something is not included, we say so
                  before the project starts.
                </p>
              </div>
            </aside>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border-t border-white/[0.09]">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index
                return (
                  <div key={faq.question} className="border-b border-white/[0.09]">
                    <h3>
                      <button
                        type="button"
                        id={`faq-button-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="group flex w-full items-start gap-4 py-5 text-left sm:py-6"
                      >
                        <span className="w-6 shrink-0 pt-0.5 font-mono text-[10px] tracking-[0.1em] text-brand/60">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={cn(
                            'flex-1 text-[14.5px] font-medium leading-snug transition-colors sm:text-[15.5px]',
                            isOpen ? 'text-brand' : 'text-white/85 group-hover:text-white',
                          )}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={cn(
                            'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300',
                            isOpen
                              ? 'rotate-45 border-brand bg-brand text-ink'
                              : 'border-white/15 text-white/45 group-hover:border-brand/40 group-hover:text-brand',
                          )}
                          aria-hidden="true"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="content"
                          id={`faq-panel-${index}`}
                          role="region"
                          aria-labelledby={`faq-button-${index}`}
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-6 pl-10 pr-8 text-[13px] leading-[1.8] text-muted sm:text-[13.5px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
