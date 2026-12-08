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

const year = new Date().getFullYear()
const barcode = [1, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2]

export function Lanyard() {
  const reduceMotion = useReducedMotion()
  const surfaceRef = useRef<HTMLDivElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 20,
    mass: 0.35,
  })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 150,
    damping: 20,
    mass: 0.35,
  })
  const glareX = useTransform(pointerX, [-0.5, 0.5], ['10%', '90%'])
  const glareY = useTransform(pointerY, [-0.5, 0.5], ['6%', '94%'])
  const glare = useMotionTemplate`radial-gradient(340px circle at ${glareX} ${glareY}, rgba(255,255,255,0.12), transparent 60%)`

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
    <div className="relative flex w-full select-none flex-col items-center" aria-hidden="true">
      <motion.div
        className="relative flex flex-col items-center"
        style={{ transformOrigin: '50% 0%' }}
        animate={reduceMotion ? undefined : { rotate: [-1.1, 1.1, -1.1] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Lanyard strap — starts above the section so it hangs from the top */}
        <div className="relative z-0 h-[120px] w-[26px] overflow-hidden rounded-b-[2px] border-x border-black/50 bg-[linear-gradient(90deg,#9c3a09_0%,#ff8a45_20%,#ff6a1a_52%,#d4520f_80%,#8e3407_100%)] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.95)] sm:h-[182px] lg:h-[192px]">
          <span className="absolute inset-y-0 left-[4px] w-px bg-black/25" />
          <span className="absolute inset-y-0 right-[4px] w-px bg-white/25" />
          <span className="absolute inset-x-0 top-0 h-1 bg-black/25" />
          <div className="absolute inset-0 flex flex-col items-center justify-around py-2">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="font-geist-mono text-[6px] font-medium uppercase tracking-[0.22em] text-white/90 [writing-mode:vertical-rl]"
              >
                ROCKBOTTOM
              </span>
            ))}
          </div>
        </div>

        {/* Metal clip */}
        <div className="relative z-10 -mt-1 h-7 w-[52px] rounded-[5px] border border-[#6a6f6b] bg-[linear-gradient(180deg,#4a4f4c_0%,#171a18_45%,#333835_100%)] shadow-[0_5px_14px_rgba(0,0,0,0.6)]">
          <span className="absolute inset-x-2 top-[10px] h-[2px] rounded-full bg-black/60" />
          <span className="absolute left-1/2 top-[3px] h-[3px] w-6 -translate-x-1/2 rounded-full bg-white/10" />
        </div>

        {/* Split ring */}
        <div className="relative z-30 -mt-3 h-9 w-9 rounded-full bg-[conic-gradient(from_210deg,#5f6561,#d7dcd7,#727873,#eef1ee,#5f6561)] p-[3px] shadow-[0_4px_10px_rgba(0,0,0,0.7)]">
          <span className="block h-full w-full rounded-full bg-[#08110e] shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)]" />
        </div>

        {/* Pass card */}
        <div
          ref={surfaceRef}
          style={{ perspective: 1200 }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="relative z-10 -mt-4 flex w-full justify-center"
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              transformOrigin: '50% 4%',
            }}
            className="relative h-[350px] w-[290px] overflow-hidden rounded-[22px] border border-white/[0.12] bg-[linear-gradient(160deg,#0d2a23_0%,#0a1f1a_46%,#071512_100%)] shadow-[0_50px_90px_-34px_rgba(0,0,0,0.95),0_18px_40px_-20px_rgba(0,0,0,0.9)] sm:h-[420px] sm:w-[320px] lg:h-[430px] lg:w-[330px]"
          >
            {/* Card surface */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_65%_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-[0.13]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/[0.05]" />

            {/* Punch slot */}
            <div className="absolute left-1/2 top-[7px] z-20 h-[9px] w-[58px] -translate-x-1/2 rounded-full border border-white/[0.06] bg-[#040a08] shadow-[inset_0_2px_4px_rgba(0,0,0,0.95)]" />

            <div className="relative flex h-full flex-col p-4 pt-5 sm:p-5 sm:pt-6">
              <div className="flex items-center justify-between px-0.5 font-geist text-[12px] text-white/75 sm:text-[13px]">
                <span>Studio Pass</span>
                <span className="text-white/40">{year}</span>
              </div>

              {/* Monogram panel */}
              <div className="relative mt-3 min-h-0 flex-1 overflow-hidden rounded-[4px] border border-white/[0.08] bg-[#06120f]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,106,26,0.34),rgba(255,106,26,0.07)_48%,transparent_72%)]" />
                <div className="absolute inset-0 bg-grid-sm opacity-[0.14]" />
                <div className="absolute left-1/2 top-1/2 h-[138px] w-[138px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08] sm:h-[156px] sm:w-[156px]" />
                <div className="absolute left-1/2 top-1/2 h-[108px] w-[108px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/25 sm:h-[124px] sm:w-[124px]" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[92px] font-bold leading-none tracking-[-0.07em] text-brand/20 blur-[1px] sm:text-[110px]">
                  R
                </span>
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[92px] font-bold leading-none tracking-[-0.07em] text-brand drop-shadow-[0_18px_30px_rgba(255,106,26,0.4)] sm:text-[110px]">
                  R
                </span>

                {/* Corner ticks */}
                <span className="absolute left-2 top-2 h-2 w-2 border-l border-t border-white/20" />
                <span className="absolute right-2 top-2 h-2 w-2 border-r border-t border-white/20" />
                <span className="absolute bottom-2 right-2 h-2 w-2 border-b border-r border-white/20" />

                <span className="absolute bottom-2 left-2 rounded-full bg-brand px-2.5 py-1 font-geist-mono text-[7px] font-medium uppercase tracking-[0.1em] text-ink">
                  Open for projects
                </span>
              </div>

              {/* Identity */}
              <div className="mt-4 px-0.5">
                <p className="font-geist text-[23px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[26px]">
                  ROCKBOTTOM
                </p>
                <p className="mt-1.5 font-geist-mono text-[7px] uppercase tracking-[0.24em] text-white/45 sm:text-[7.5px]">
                  Digital Development Studio
                </p>
              </div>

              {/* Footer */}
              <div className="mt-3 flex items-end justify-between border-t border-white/[0.09] px-0.5 pt-3">
                <span className="font-geist-mono text-[6.5px] uppercase tracking-[0.16em] text-white/35">
                  We Build. You Grow.
                </span>
                <div className="flex h-5 items-stretch gap-[2px]" aria-hidden="true">
                  {barcode.map((width, index) => (
                    <span key={index} className="bg-white/55" style={{ width: `${width}px` }} />
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ background: glare }}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
