import { useRef } from 'react'
import type { PointerEvent } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { BrandMark } from './BrandMark'

export function Lanyard() {
  const reduceMotion = useReducedMotion()
  const surfaceRef = useRef<HTMLDivElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [9, -9]), {
    stiffness: 120,
    damping: 18,
    mass: 0.4,
  })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-13, 13]), {
    stiffness: 120,
    damping: 18,
    mass: 0.4,
  })
  const glareX = useTransform(pointerX, [-0.5, 0.5], ['12%', '88%'])
  const glareY = useTransform(pointerY, [-0.5, 0.5], ['8%', '92%'])
  const glare = useMotionTemplate`radial-gradient(320px circle at ${glareX} ${glareY}, rgba(255,255,255,0.13), transparent 62%)`

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse' || !surfaceRef.current) return
    const rect = surfaceRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <div
      className="relative flex h-[540px] w-full items-start justify-center pt-1 sm:h-[620px] lg:h-[640px]"
      aria-hidden="true"
    >
      {/* Ambient rings behind the pass */}
      <div className="pointer-events-none absolute inset-0 flex items-start justify-center">
        <div className="relative top-10 h-[420px] w-[420px] rounded-full border border-white/[0.05] sm:h-[500px] sm:w-[500px]">
          <div className="absolute -inset-10 rounded-full border border-white/[0.035]" />
          <div className="absolute -inset-24 rounded-full border border-white/[0.025]" />
          <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand" />
        </div>
      </div>

      <motion.div
        className="relative flex flex-col items-center"
        style={{ transformOrigin: '50% 0%' }}
        animate={reduceMotion ? undefined : { rotate: [-1.4, 1.4, -1.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Lanyard strap */}
        <div className="relative z-0 flex w-10 flex-col items-center">
          <div className="relative h-[104px] w-[26px] overflow-hidden rounded-b-[3px] border-x border-[#3a3a3a] bg-[linear-gradient(90deg,#202020_0%,#3a3a3a_40%,#232323_70%,#181818_100%)] shadow-[0_6px_16px_rgba(0,0,0,0.5)] sm:h-[128px]">
            <span className="absolute inset-y-0 left-[5px] w-px bg-brand/50" />
            <span className="absolute inset-y-0 right-[5px] w-px bg-brand/20" />
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-mono text-[6px] uppercase tracking-[0.08em] text-white/25">
              RBRBRB
            </span>
          </div>
          {/* Metal clip */}
          <div className="relative z-10 -mt-1 h-6 w-12 rounded-[4px] border border-[#4a4a4a] bg-[linear-gradient(180deg,#4a4a4a,#232323_45%,#3a3a3a)] shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
            <span className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-black/50" />
          </div>
        </div>

        {/* Pass card */}
        <div
          ref={surfaceRef}
          style={{ perspective: 1200 }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="-mt-5 z-10"
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              transformOrigin: '50% 6%',
            }}
            className="relative h-[400px] w-[272px] overflow-hidden rounded-[26px] border border-white/[0.13] bg-[#171717] shadow-[0_45px_90px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.03)] sm:h-[460px] sm:w-[312px]"
          >
            {/* Surface treatment */}
            <div className="absolute inset-0 bg-[radial-gradient(140%_75%_at_50%_-15%,rgba(255,106,26,0.18),transparent_58%)]" />
            <div className="absolute inset-0 bg-grid-sm opacity-[0.18]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            {/* Punch hole */}
            <div className="absolute left-1/2 top-4 h-2.5 w-16 -translate-x-1/2 rounded-full border border-white/10 bg-ink shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)]" />

            <div className="relative flex h-full flex-col p-5 pt-9 sm:p-6 sm:pt-10">
              <div className="flex items-start justify-between gap-3">
                <BrandMark />
                <span className="font-mono text-[8px] tracking-[0.16em] text-white/35">RB—001</span>
              </div>

              <div className="mt-7 flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-brand/90">
                  Studio Pass
                </span>
                <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">
                  No. 001
                </span>
              </div>

              {/* Emblem */}
              <div className="relative mt-6 flex flex-1 flex-col items-center justify-center">
                <div className="relative flex h-[142px] w-[142px] items-center justify-center sm:h-[164px] sm:w-[164px]">
                  <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
                  <div className="absolute inset-[14px] rounded-full border border-dashed border-white/10" />
                  <div className="absolute inset-[34px] rounded-full bg-[radial-gradient(circle_at_34%_28%,#FFC29E_0%,#FF8A45_24%,#FF6A1A_52%,#8A3110_100%)] shadow-[0_22px_55px_-12px_rgba(255,106,26,0.55),inset_0_1px_1px_rgba(255,255,255,0.35)]" />
                  <span className="relative font-display text-[34px] font-bold tracking-[-0.06em] text-[#1a0d06]/80 sm:text-[40px]">
                    RB
                  </span>
                  <span className="absolute -right-3 top-2 h-1 w-1 rounded-full bg-brand" />
                  <span className="absolute -left-2 bottom-5 h-1 w-1 rounded-full bg-white/30" />
                </div>
              </div>

              <div className="mt-4">
                <p className="font-display text-[21px] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[24px]">
                  TWO DEVELOPERS
                  <br />
                  <span className="text-brand">ONE VISION.</span>
                </p>

                <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/[0.09] pt-3.5">
                  <div>
                    <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-white/30">
                      Digital Development Studio
                    </p>
                    <p className="mt-1 text-[10px] text-white/65">Independent · Worldwide</p>
                  </div>
                  <div className="flex h-7 items-end gap-[2px]" aria-hidden="true">
                    {[3, 6, 2, 7, 4, 8, 3, 5].map((height, index) => (
                      <span
                        key={index}
                        className="w-[2px] rounded-sm bg-white/35"
                        style={{ height: `${height * 3}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ background: glare }}
            />
            <div className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/[0.05]" />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating technical labels */}
      <div className="pointer-events-none absolute left-0 top-[46%] hidden -translate-x-2 items-center gap-2 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 backdrop-blur-sm xl:flex">
        <span className="h-1 w-1 rounded-full bg-brand" />
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">Design → Code</span>
      </div>
      <div className="pointer-events-none absolute bottom-[18%] right-0 hidden translate-x-2 items-center gap-2 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 backdrop-blur-sm xl:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">Built to scale</span>
        <span className="h-1 w-1 rounded-full bg-brand" />
      </div>
    </div>
  )
}
