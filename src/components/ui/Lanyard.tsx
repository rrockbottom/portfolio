import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'

const year = new Date().getFullYear()
const barcode = [1, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2]

const RAD = 180 / Math.PI
const MAX_ANGLE = 1.32 // ~75.6° from vertical
const GRAVITY = 16 // pendulum restoring strength
const DAMPING = 1.7
const IDLE_DELAY = 3 // seconds before the rest sway kicks in

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function Lanyard() {
  const reduceMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const surfaceRef = useRef<HTMLDivElement>(null)
  const pivot = useRef({ x: 0, y: 0 })

  const [dragging, setDragging] = useState(false)
  const [hinted, setHinted] = useState(false)

  // Pendulum state
  const angle = useMotionValue(0)
  const rotateDeg = useMotionValue(0)
  const angularVel = useRef(0)
  const drag = useRef({
    active: false,
    lastAngle: 0,
    lastTime: 0,
    vel: 0,
    idleClock: 0,
    idleTime: 0,
  })

  // Card 3D tilt
  const velocityTiltY = useMotionValue(0)
  const velocityTiltX = useMotionValue(0)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)

  // Hover parallax + glare
  const hoverX = useMotionValue(0)
  const hoverY = useMotionValue(0)
  const hoverTiltY = useSpring(useTransform(hoverX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 120,
    damping: 18,
    mass: 0.5,
  })
  const hoverTiltX = useSpring(useTransform(hoverY, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 18,
    mass: 0.5,
  })
  const glareX = useTransform(hoverX, [-0.5, 0.5], ['12%', '88%'])
  const glareY = useTransform(hoverY, [-0.5, 0.5], ['8%', '92%'])
  const glare = useMotionTemplate`radial-gradient(340px circle at ${glareX} ${glareY}, rgba(255,255,255,0.12), transparent 60%)`

  const angleFromPoint = (clientX: number, clientY: number) => {
    const dx = clientX - pivot.current.x
    const dy = Math.max(clientY - pivot.current.y, 24)
    return clamp(Math.atan2(dx, dy), -MAX_ANGLE, MAX_ANGLE)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !rootRef.current) return
    const rect = rootRef.current.getBoundingClientRect()
    pivot.current = { x: rect.left + rect.width / 2, y: rect.top }

    drag.current.active = true
    drag.current.lastTime = performance.now()
    drag.current.vel = 0
    drag.current.idleTime = 0

    const desired = angleFromPoint(event.clientX, event.clientY)
    drag.current.lastAngle = desired
    angle.set(desired)
    rotateDeg.set(desired * RAD)

    setDragging(true)
    setHinted(true)
    surfaceRef.current?.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    // Hover parallax (mouse only, and not while dragging)
    const surface = surfaceRef.current
    if (surface && event.pointerType === 'mouse' && !drag.current.active) {
      const rect = surface.getBoundingClientRect()
      hoverX.set((event.clientX - rect.left) / rect.width - 0.5)
      hoverY.set((event.clientY - rect.top) / rect.height - 0.5)
    }

    if (!drag.current.active) return

    const now = performance.now()
    const dt = Math.max(now - drag.current.lastTime, 8) / 1000
    const desired = angleFromPoint(event.clientX, event.clientY)
    const instant = (desired - drag.current.lastAngle) / dt
    drag.current.vel = drag.current.vel * 0.55 + instant * 0.45
    drag.current.lastAngle = desired
    drag.current.lastTime = now
    drag.current.idleTime = 0

    angle.set(desired)
    rotateDeg.set(desired * RAD)
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return
    drag.current.active = false
    angularVel.current = clamp(drag.current.vel, -7, 7)
    setDragging(false)
    if (surfaceRef.current?.hasPointerCapture(event.pointerId)) {
      surfaceRef.current.releasePointerCapture(event.pointerId)
    }
  }

  const resetHover = () => {
    hoverX.set(0)
    hoverY.set(0)
  }

  useAnimationFrame((_time, delta) => {
    if (reduceMotion) return
    const dt = Math.min(delta, 32) / 1000

    if (drag.current.active) {
      drag.current.idleClock += dt
      velocityTiltY.set(clamp(-drag.current.vel * 9, -18, 18))
      velocityTiltX.set(clamp(angle.get() * -4, -6, 6))
    } else {
      let ang = angle.get()
      let vel = angularVel.current

      drag.current.idleClock += dt
      drag.current.idleTime += dt

      let acc = -GRAVITY * Math.sin(ang) - DAMPING * vel

      // Gentle ambient sway once the badge has settled and is untouched.
      if (drag.current.idleTime > IDLE_DELAY) {
        acc += 0.55 * Math.sin(drag.current.idleClock * 0.85)
      }

      vel += acc * dt
      ang += vel * dt

      if (ang > MAX_ANGLE) {
        ang = MAX_ANGLE
        vel *= -0.35
      } else if (ang < -MAX_ANGLE) {
        ang = -MAX_ANGLE
        vel *= -0.35
      }

      angularVel.current = vel
      angle.set(ang)
      rotateDeg.set(ang * RAD)
      velocityTiltY.set(clamp(-vel * 10, -17, 17))
      velocityTiltX.set(clamp(ang * -4, -6, 6))
    }

    rotateY.set(velocityTiltY.get() + hoverTiltY.get())
    rotateX.set(velocityTiltX.get() + hoverTiltX.get())
  })

  return (
    <div ref={rootRef} className="relative flex w-full select-none flex-col items-center">
      <motion.div
        data-lanyard-assembly
        className="relative flex flex-col items-center will-change-transform"
        style={{ rotate: rotateDeg, transformOrigin: '50% 0%' }}
      >
        {/* Lanyard strap — starts above the section so it hangs from the top */}
        <div className="relative z-0 h-[104px] w-[26px] overflow-hidden rounded-b-[2px] border-x border-black/50 bg-[linear-gradient(90deg,#9c3a09_0%,#ff8a45_20%,#ff6a1a_52%,#d4520f_80%,#8e3407_100%)] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.95)] sm:h-[150px] lg:h-[168px]">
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
          data-lanyard-surface
          style={{ perspective: 1200 }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={resetHover}
          className={`relative z-10 -mt-4 flex w-full touch-none justify-center ${
            reduceMotion ? 'cursor-default' : dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              transformOrigin: '50% 4%',
            }}
            className="relative h-[330px] w-[262px] overflow-hidden rounded-[20px] border border-white/[0.12] bg-[linear-gradient(160deg,#0d2a23_0%,#0a1f1a_46%,#071512_100%)] shadow-[0_50px_90px_-34px_rgba(0,0,0,0.95),0_18px_40px_-20px_rgba(0,0,0,0.9)] sm:h-[384px] sm:w-[296px] lg:h-[404px] lg:w-[312px]"
          >
            {/* Card surface */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_65%_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-[0.13]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/[0.05]" />

            {/* Punch slot */}
            <div className="pointer-events-none absolute left-1/2 top-[7px] z-20 h-[9px] w-[58px] -translate-x-1/2 rounded-full border border-white/[0.06] bg-[#040a08] shadow-[inset_0_2px_4px_rgba(0,0,0,0.95)]" />

            <div className="pointer-events-none relative flex h-full flex-col p-4 pt-5 sm:p-5 sm:pt-6">
              <div className="flex items-center justify-between px-0.5 font-geist text-[12px] text-white/75 sm:text-[13px]">
                <span>Studio Pass</span>
                <span className="text-white/40">{year}</span>
              </div>

              {/* Monogram panel */}
              <div className="relative mt-3 min-h-0 flex-1 overflow-hidden rounded-[4px] border border-white/[0.08] bg-[#06120f]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,106,26,0.34),rgba(255,106,26,0.07)_48%,transparent_72%)]" />
                <div className="absolute inset-0 bg-grid-sm opacity-[0.14]" />
                <div className="absolute left-1/2 top-1/2 h-[128px] w-[128px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08] sm:h-[146px] sm:w-[146px]" />
                <div className="absolute left-1/2 top-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/25 sm:h-[116px] sm:w-[116px]" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[84px] font-bold leading-none tracking-[-0.07em] text-brand/20 blur-[1px] sm:text-[102px]">
                  R
                </span>
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[84px] font-bold leading-none tracking-[-0.07em] text-brand drop-shadow-[0_18px_30px_rgba(255,106,26,0.4)] sm:text-[102px]">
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
              <div className="mt-3.5 px-0.5">
                <p className="font-geist text-[21px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[24px]">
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

      {/* Drag affordance */}
      {!reduceMotion && !hinted ? (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/55 px-3 py-1 font-geist-mono text-[8px] uppercase tracking-[0.2em] text-white/60 backdrop-blur-sm"
        >
          Drag the pass
        </motion.span>
      ) : null}
    </div>
  )
}
