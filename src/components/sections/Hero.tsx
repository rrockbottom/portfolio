import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowUpRight, Globe2 } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import { Lanyard } from '../ui/Lanyard'

const fineStrands = [
  'M720 -140 C 656 100 536 242 414 366',
  'M720 -140 C 690 120 630 258 566 402',
  'M720 -140 C 748 118 800 248 886 380',
  'M720 -140 C 790 148 906 280 1014 408',
  'M720 -140 C 612 160 470 296 330 430',
  'M720 -140 C 846 166 1002 302 1124 448',
  'M720 -140 C 584 110 428 226 268 356',
  'M720 -140 C 864 116 1034 226 1188 372',
  'M720 -140 C 700 170 664 340 628 520',
  'M720 -140 C 760 172 812 330 860 512',
]

const wideStrands = [
  'M720 -160 C 548 130 318 254 92 442',
  'M720 -160 C 900 132 1136 254 1356 446',
  'M720 -120 C 486 220 258 344 58 548',
  'M720 -120 C 964 222 1194 348 1398 556',
]

const brightStrands = [
  'M720 -80 C 700 120 676 260 648 400',
  'M720 -80 C 742 122 770 262 798 404',
  'M720 -80 C 664 150 592 270 522 408',
  'M720 -80 C 778 150 850 272 922 410',
  'M720 -80 C 596 170 468 292 350 420',
  'M720 -80 C 846 172 976 294 1094 424',
  'M720 -80 C 638 190 560 330 500 470',
  'M720 -80 C 806 190 884 330 948 472',
]

export function Hero({ onStartProject }: { onStartProject: () => void }) {
  const reduceMotion = useReducedMotion()

  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } },
  }

  const item: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      }

  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#070707]">
      {/* Cinematic light-field backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="hero-core" cx="50%" cy="36%" r="56%">
              <stop offset="0%" stopColor="#FF6A1A" stopOpacity="0.14" />
              <stop offset="52%" stopColor="#FF6A1A" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#FF6A1A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hero-strand" x1="0" y1="0" x2="0.15" y2="1">
              <stop offset="0%" stopColor="#FFC59B" stopOpacity="0.85" />
              <stop offset="42%" stopColor="#FF6A1A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FF6A1A" stopOpacity="0" />
            </linearGradient>
            <filter id="hero-blur-fine">
              <feGaussianBlur stdDeviation="4" />
            </filter>
            <filter id="hero-blur-wide">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <radialGradient id="hero-vignette" cx="50%" cy="42%" r="72%">
              <stop offset="0%" stopColor="#070707" stopOpacity="0" />
              <stop offset="58%" stopColor="#070707" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#070707" stopOpacity="1" />
            </radialGradient>
          </defs>

          <rect width="1440" height="900" fill="#070707" />
          <ellipse cx="742" cy="352" rx="540" ry="480" fill="url(#hero-core)" />

          <g
            filter="url(#hero-blur-wide)"
            stroke="url(#hero-strand)"
            fill="none"
            strokeWidth="3"
            opacity="0.55"
          >
            {wideStrands.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          <g
            filter="url(#hero-blur-fine)"
            stroke="url(#hero-strand)"
            fill="none"
            strokeWidth="1.4"
            opacity="0.8"
          >
            {fineStrands.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          <g stroke="url(#hero-strand)" fill="none" strokeWidth="0.9" opacity="0.7">
            {brightStrands.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          <rect width="1440" height="900" fill="url(#hero-vignette)" />
        </svg>

        <div className="absolute left-1/2 top-0 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand/[0.08] blur-[130px]" />
        <div className="absolute right-[6%] top-[4%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(255,106,26,0.1),transparent_66%)] blur-[90px]" />
        <div className="absolute left-[6%] top-[16%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(92,178,184,0.05),transparent_66%)] blur-[100px]" />
        <div className="absolute inset-0 bg-grid opacity-[0.16] [mask-image:radial-gradient(ellipse_at_50%_34%,black,transparent_74%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-5 sm:px-8 lg:block lg:px-12">
        {/* Lanyard badge — hangs from the top edge */}
        <div className="relative z-20 mx-auto w-full max-w-[300px] shrink-0 sm:max-w-[320px] lg:absolute lg:left-1/2 lg:top-0 lg:w-[318px] lg:max-w-none lg:-translate-x-1/2">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Lanyard />
          </motion.div>
        </div>

        <motion.div
          variants={group}
          initial="hidden"
          animate="show"
          className="contents"
        >
          {/* Location stamp */}
          <motion.div
            variants={item}
            className="relative z-20 mt-9 flex justify-center lg:absolute lg:left-12 lg:top-[55%] lg:mt-0 lg:justify-start"
          >
            <div className="inline-flex items-stretch overflow-hidden border border-white/10 bg-black/35 backdrop-blur-sm">
              <span className="grid w-10 place-items-center bg-brand text-ink sm:w-11">
                <Globe2 className="h-5 w-5" />
              </span>
              <span className="px-3.5 py-2 font-geist-mono text-[8px] uppercase leading-[1.7] tracking-[0.16em] text-white/65 sm:px-4">
                Independent studio
                <br />
                Working worldwide
              </span>
            </div>
          </motion.div>

          {/* Intro + CTAs */}
          <motion.div
            variants={item}
            className="relative z-20 mx-auto mt-4 w-full max-w-[440px] lg:absolute lg:right-12 lg:top-[45%] lg:mt-0 lg:max-w-[300px] lg:text-right xl:max-w-[410px]"
          >
            <p className="font-geist-mono text-[9px] uppercase tracking-[0.24em] text-brand">
              We Build. You Grow.
            </p>
            <p className="mx-auto mt-3 max-w-[440px] font-geist text-[16px] leading-[1.55] text-white/90 sm:text-[19px] lg:ml-auto lg:text-[18px] xl:text-[21px]">
              We design and build, from idea to code. Websites that look sharp, load fast and work
              harder for your business.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 lg:justify-end">
              <ButtonLink
                href="#contact"
                onClick={(event) => {
                  event.preventDefault()
                  onStartProject()
                }}
                className="px-3 py-3 text-[12px] sm:px-6 sm:py-3.5 sm:text-[13.5px]"
              >
                Start Your Project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink
                href="#work"
                variant="secondary"
                className="px-3 py-3 text-[12px] sm:px-6 sm:py-3.5 sm:text-[13.5px]"
              >
                Explore Our Work
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </ButtonLink>
            </div>

            <p className="mt-4 hidden font-geist-mono text-[8px] uppercase tracking-[0.16em] text-white/35 lg:block">
              E-commerce · Business sites · Portfolios · Landing pages
            </p>
          </motion.div>
        </motion.div>

        {/* Oversized brand name — the hero's editorial anchor */}
        <div className="relative z-0 mt-auto w-full overflow-hidden pt-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:pt-0">
          <motion.h1
            initial={reduceMotion ? { opacity: 0 } : { y: '35%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap text-center font-condensed text-[clamp(5.6rem,24.5vw,23rem)] uppercase leading-[0.72] tracking-[-0.005em] text-white"
          >
            ROCK<span className="text-brand">BOTTOM</span>
            <span className="sr-only">
              {' '}
              — Website Development &amp; Digital Design Studio. We Build. You Grow.
            </span>
          </motion.h1>
        </div>
      </div>
    </section>
  )
}
