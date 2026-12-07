import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import { Lanyard } from '../ui/Lanyard'

export function Hero({ onStartProject }: { onStartProject: () => void }) {
  const reduceMotion = useReducedMotion()

  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
  }

  const item: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
      }

  const line: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }
    : {
        hidden: { opacity: 0, y: '105%' },
        show: { opacity: 1, y: '0%', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
      }

  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* Cinematic backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.55)_55%,transparent_92%)]" />
        <div className="absolute -right-[18%] -top-[30%] h-[780px] w-[780px] rounded-full bg-[radial-gradient(circle,rgba(255,106,26,0.16)_0%,rgba(255,106,26,0.05)_38%,transparent_68%)] blur-2xl" />
        <div className="absolute -left-[10%] top-[35%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,106,26,0.06),transparent_65%)] blur-2xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Technical marks */}
        <svg
          className="absolute right-[6%] top-24 h-10 w-10 text-white/20"
          viewBox="0 0 40 40"
          fill="none"
        >
          <path d="M20 0v12M20 28v12M0 20h12M28 20h12" stroke="currentColor" strokeWidth="1" />
          <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="absolute bottom-24 right-[4%] hidden font-mono text-[9px] tracking-[0.25em] text-white/20 lg:block">
          [ 10.0000° N — DIGITAL ]
        </span>
      </div>

      <div className="container-x">
        <div className="grid items-center gap-10 pb-16 pt-28 sm:pt-32 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.04fr_0.96fr] lg:gap-6 lg:pb-20 lg:pt-36">
          <motion.div
            variants={group}
            initial="hidden"
            animate="show"
            className="relative z-10 max-w-[680px]"
          >
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/65 sm:text-[10px]">
                  Independent Digital Development Studio
                </span>
              </span>
            </motion.div>

            <h1 className="mt-7 text-[clamp(2.7rem,5.4vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span variants={line} className="block">
                  Your Vision.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span variants={line} className="block">
                  Our <span className="text-brand text-shadow-glow">Code.</span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span variants={line} className="block">
                  Your Digital <span className="text-brand">Future.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-[520px] text-[15px] leading-[1.75] text-muted sm:text-base"
            >
              ROCKBOTTOM is an independent digital development studio helping individuals and
              businesses turn ideas into powerful online experiences through modern design and
              technology.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#contact" onClick={(event) => { event.preventDefault(); onStartProject() }}>
                Start Your Project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="#work" variant="secondary">
                Explore Our Work
                <span className="grid h-5 w-5 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-brand group-hover:text-brand">
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </ButtonLink>
            </motion.div>

            <motion.ul
              variants={item}
              className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.08] pt-5"
            >
              {['Two developers', 'Direct collaboration', 'Working worldwide'].map((label) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-brand" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45 sm:text-[10px]">
                    {label}
                  </span>
                </li>
              ))}
            </motion.ul>

            <motion.a
              variants={item}
              href="#about"
              className="mt-12 hidden w-fit items-center gap-3 text-white/40 transition-colors hover:text-white/80 sm:flex"
              aria-label="Scroll to the About section"
            >
              <span className="relative flex h-9 w-5 items-start justify-center overflow-hidden rounded-full border border-white/20 p-1">
                <span className="h-1.5 w-1 rounded-full bg-brand motion-safe:animate-scroll-line" />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em]">Scroll to explore</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:pt-4"
          >
            <Lanyard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
