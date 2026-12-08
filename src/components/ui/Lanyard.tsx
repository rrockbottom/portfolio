import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import {
  animate,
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
const MAX_ANGLE = 1.42 // ~81° from vertical
const GRAVITY = 2600 // px / s²
const DAMPING = 4.2
const LIFT_FACTOR = 0.35 // how much vertical drag shortens the lanyard
const IDLE_DELAY = 3

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const ropeForWidth = (width: number) => (width >= 1024 ? 168 : width >= 640 ? 150 : 104)

export function Lanyard() {
  const reduceMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const pivot = useRef({ x: 0, y: 0 })

  const initialRope =
    typeof window === 'undefined' ? 168 : ropeForWidth(window.innerWidth)
  const ropeRef = useRef(initialRope)
  const [, setRope] = useState(initialRope)

  // Keep track of breakpoints so a resize only repositions the badge when the
  // strap length actually changes (and never interrupts the initial drop-in).
  const sizeRef = useRef({
    width: typeof window === 'undefined' ? 1440 : window.innerWidth,
    rope: initialRope,
  })

  const [dragging, setDragging] = useState(false)
  const [hinted, setHinted] = useState(false)

  // A = point where the lanyard meets the clip. Simulated in px from the pivot.
  const sim = useRef({
    ax: 0,
    ay: initialRope,
    vx: 0,
    vy: 0,
    spin: 0,
    spinVel: 0,
    dragging: false,
    startPointerAngle: 0,
    startRopeAngle: 0,
    startPointerRadius: 0,
    startRopeLength: initialRope,
    thetaVel: 0,
    lastTime: 0,
    idleClock: 0,
    idleTime: 0,
  })

  const entryControls = useRef<{ stop: () => void } | null>(null)

  const axMV = useMotionValue(0)
  const ayMV = useMotionValue(sim.current.ay)
  const ropeRotMV = useMotionValue(0)
  const strapScaleMV = useMotionValue(1)
  const cardRotMV = useMotionValue(0)
  const entryY = useMotionValue(reduceMotion ? 0 : -580)

  // 3D tilt
  const velocityTiltY = useMotionValue(0)
  const velocityTiltX = useMotionValue(0)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)

  // Hover parallax + glare
  const hoverX = useMotionValue(0)
  const hoverY = useMotionValue(0)
  const hoverTiltY = useSpring(useTransform(hoverX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 18,
    mass: 0.5,
  })
  const hoverTiltX = useSpring(useTransform(hoverY, [-0.5, 0.5], [4, -4]), {
    stiffness: 120,
    damping: 18,
    mass: 0.5,
  })
  const glareX = useTransform(hoverX, [-0.5, 0.5], ['12%', '88%'])
  const glareY = useTransform(hoverY, [-0.5, 0.5], ['8%', '92%'])
  const glare = useMotionTemplate`radial-gradient(340px circle at ${glareX} ${glareY}, rgba(255,255,255,0.12), transparent 60%)`

  const syncVisuals = () => {
    const s = sim.current
    const length = ropeRef.current
    const dist = Math.hypot(s.ax, s.ay)

    axMV.set(s.ax)
    ayMV.set(s.ay)

    const ropeAngle = dist > 0.5 ? Math.atan2(s.ax, s.ay) : 0
    ropeRotMV.set(ropeAngle * RAD)
    strapScaleMV.set(clamp(dist / length, 0, 1))

    // The card always hangs from the clip, so it follows the strap angle.
    const align = Math.atan2(s.ax, Math.max(s.ay, 1))
    cardRotMV.set((align + s.spin) * RAD)

    velocityTiltY.set(clamp(s.vx * 0.02, -16, 16))
    velocityTiltX.set(clamp(-s.vy * 0.01, -5, 5))
  }

  // Responsive lanyard length.
  useEffect(() => {
    const onResize = () => {
      const width = window.innerWidth
      const next = ropeForWidth(width)
      const info = sizeRef.current
      const changed = next !== info.rope
      info.width = width
      info.rope = next
      if (!changed) return

      ropeRef.current = next
      setRope(next)
      if (!sim.current.dragging && !reduceMotion) {
        const s = sim.current
        const wasSettled = Math.hypot(s.vx, s.vy) < 40
        s.vx = 0
        s.vy = 0
        if (wasSettled) {
          s.ax = 0
          s.ay = next
          s.spin = 0
          s.spinVel = 0
          syncVisuals()
        }
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion) {
      const s = sim.current
      s.ax = 0
      s.ay = ropeRef.current
      s.vx = 0
      s.vy = 0
      s.spin = 0
      s.spinVel = 0
      s.dragging = false
      entryControls.current?.stop()
      entryControls.current = null
      entryY.set(0)
      syncVisuals()
      rotateX.set(0)
      rotateY.set(0)
      return
    }

    // Drop in from above, then swing to rest — the whole assembly (strap and
    // card) travels together so the lanyard stays attached at the top edge.
    const s = sim.current
    const length = ropeRef.current
    s.ax = length * 0.12
    s.ay = Math.sqrt(Math.max(length * length - s.ax * s.ax, 0))
    s.vx = -90
    s.vy = 40
    s.spin = 0
    s.spinVel = 0
    s.idleClock = 0
    s.idleTime = 0
    syncVisuals()

    entryY.set(-560)
    entryControls.current = animate(entryY, 0, {
      type: 'spring',
      stiffness: 34,
      damping: 9.5,
      mass: 1.05,
      restDelta: 0.5,
      delay: 0.08,
    })

    return () => {
      entryControls.current?.stop()
      entryControls.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion])

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !rootRef.current) return
    const rect = rootRef.current.getBoundingClientRect()
    pivot.current = { x: rect.left + rect.width / 2, y: rect.top }

    // If the user grabs the pass while it is still dropping in, finish the
    // entrance immediately so the drag and the visual stay in sync.
    if (entryY.get() !== 0) {
      entryControls.current?.stop()
      entryControls.current = null
      entryY.set(0)
    }

    const relX = event.clientX - pivot.current.x
    const relY = Math.max(event.clientY - pivot.current.y, 1)
    const s = sim.current

    s.dragging = true
    s.startPointerAngle = Math.atan2(relX, relY)
    s.startRopeAngle = Math.atan2(s.ax, Math.max(s.ay, 1))
    s.startPointerRadius = Math.hypot(relX, relY)
    s.startRopeLength = Math.hypot(s.ax, s.ay)
    s.thetaVel = 0
    s.idleTime = 0
    s.lastTime = performance.now()

    hoverX.set(0)
    hoverY.set(0)
    setDragging(true)
    setHinted(true)
    cardRef.current?.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (card && event.pointerType === 'mouse' && !sim.current.dragging) {
      const rect = card.getBoundingClientRect()
      hoverX.set((event.clientX - rect.left) / rect.width - 0.5)
      hoverY.set((event.clientY - rect.top) / rect.height - 0.5)
    }

    const s = sim.current
    if (!s.dragging) return

    const now = performance.now()
    const dt = Math.max(now - s.lastTime, 8) / 1000
    s.lastTime = now

    const relX = event.clientX - pivot.current.x
    const relY = Math.max(event.clientY - pivot.current.y, 1)
    const pointerAngle = Math.atan2(relX, relY)
    const pointerRadius = Math.hypot(relX, relY)

    // Angular delta keeps the card following the user's drag direction without jumping.
    const angle = clamp(
      s.startRopeAngle + (pointerAngle - s.startPointerAngle),
      -MAX_ANGLE,
      MAX_ANGLE,
    )
    // Radial delta lets the user lift the badge (the strap goes slack).
    const length = clamp(
      s.startRopeLength + LIFT_FACTOR * (pointerRadius - s.startPointerRadius),
      0,
      ropeRef.current,
    )

    const prevAx = s.ax
    const prevAy = s.ay
    const prevAlign = Math.atan2(prevAx, Math.max(prevAy, 1))

    s.ax = Math.sin(angle) * length
    s.ay = Math.cos(angle) * length

    const instVx = (s.ax - prevAx) / dt
    const instVy = (s.ay - prevAy) / dt
    s.vx = s.vx * 0.6 + instVx * 0.4
    s.vy = s.vy * 0.6 + instVy * 0.4

    const align = Math.atan2(s.ax, Math.max(s.ay, 1))
    s.thetaVel = s.thetaVel * 0.6 + ((align - prevAlign) / dt) * 0.4
    s.spin *= 0.8
    s.idleTime = 0

    syncVisuals()
    rotateY.set(velocityTiltY.get() + hoverTiltY.get())
    rotateX.set(velocityTiltX.get() + hoverTiltX.get())
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const s = sim.current
    if (!s.dragging) return
    s.dragging = false
    setDragging(false)

    // If the lanyard was slack (lifted), let the card keep its spin and flip.
    const length = Math.hypot(s.ax, s.ay)
    if (length < ropeRef.current * 0.92) {
      s.spinVel = clamp(s.thetaVel * 0.8 + s.vx * 0.005, -7, 7)
    } else {
      s.spinVel = 0
    }

    s.vx = clamp(s.vx, -1600, 1600)
    s.vy = clamp(s.vy, -1800, 1800)

    if (cardRef.current?.hasPointerCapture(event.pointerId)) {
      cardRef.current.releasePointerCapture(event.pointerId)
    }
  }

  const resetHover = () => {
    hoverX.set(0)
    hoverY.set(0)
  }

  useAnimationFrame((time, delta) => {
    if (reduceMotion) return
    const dt = Math.min(delta, 32) / 1000
    const s = sim.current
    const length = ropeRef.current

    if (s.dragging) {
      // Holding the pointer still should bleed off momentum, otherwise the
      // badge keeps swinging on release as if it had just been thrown.
      if (performance.now() - s.lastTime > 45) {
        const settle = Math.exp(-16 * dt)
        s.vx *= settle
        s.vy *= settle
        s.thetaVel *= settle
        s.spinVel *= settle
      }
    } else {
      s.idleClock += dt
      s.idleTime += dt

      // Gravity + air damping
      s.vy += GRAVITY * dt
      const damp = Math.exp(-DAMPING * dt)
      s.vx *= damp
      s.vy *= damp

      // A very slow ambient sway once it has settled.
      if (s.idleTime > IDLE_DELAY && Math.hypot(s.vx, s.vy) < 6) {
        s.vx += 18 * Math.sin(time * 0.0009) * dt
      }

      s.ax += s.vx * dt
      s.ay += s.vy * dt

      // Rope constraint: it cannot stretch past its length.
      let dist = Math.hypot(s.ax, s.ay)
      if (dist > length) {
        const nx = s.ax / dist
        const ny = s.ay / dist
        s.ax = nx * length
        s.ay = ny * length
        const radial = s.vx * nx + s.vy * ny
        if (radial > 0) {
          s.vx -= radial * nx
          s.vy -= radial * ny
        }
        dist = length
      }

      // Taut: the card aligns with the strap. Slack: it can spin freely.
      if (dist > length * 0.98) {
        const settle = Math.exp(-10 * dt)
        s.spin *= settle
        s.spinVel *= settle
      } else {
        s.spin += s.spinVel * dt
        s.spinVel *= Math.exp(-1.1 * dt)
      }
    }

    syncVisuals()
    rotateY.set(velocityTiltY.get() + hoverTiltY.get())
    rotateX.set(velocityTiltX.get() + hoverTiltX.get())
  })

  return (
    <div
      ref={rootRef}
      className="relative h-[466px] w-full select-none sm:h-[566px] lg:h-[604px]"
    >
      <motion.div data-lanyard-entrance style={{ y: entryY }} className="absolute inset-0">
        {/* Lanyard strap — stretches from the pivot down to the clip */}
        <div className="absolute left-1/2 top-0 z-0 w-[26px] -translate-x-1/2">
        <motion.div
          style={{ rotate: ropeRotMV, scaleY: strapScaleMV, transformOrigin: '50% 0%' }}
          className="relative h-[104px] w-full overflow-hidden rounded-b-[2px] border-x border-black/50 bg-[linear-gradient(90deg,#9c3a09_0%,#ff8a45_20%,#ff6a1a_52%,#d4520f_80%,#8e3407_100%)] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.95)] sm:h-[150px] lg:h-[168px]"
        >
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
        </motion.div>
      </div>

      {/* Hanging badge assembly — follows the rope end */}
      <div className="absolute left-1/2 top-0 z-10 w-[262px] -translate-x-1/2 sm:w-[296px] lg:w-[312px]">
        <motion.div
          data-lanyard-assembly
          style={{
            x: axMV,
            y: ayMV,
            rotate: cardRotMV,
            transformOrigin: '50% 0%',
            perspective: 1200,
          }}
          className="flex flex-col items-center will-change-transform"
        >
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
            ref={cardRef}
            data-lanyard-surface
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={resetHover}
            className={`relative z-10 mt-[-16px] flex w-full touch-none justify-center ${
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
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_65%_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]" />
              <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-[0.13]" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/[0.05]" />

              <div className="pointer-events-none absolute left-1/2 top-[7px] z-20 h-[9px] w-[58px] -translate-x-1/2 rounded-full border border-white/[0.06] bg-[#040a08] shadow-[inset_0_2px_4px_rgba(0,0,0,0.95)]" />

              <div className="pointer-events-none relative flex h-full flex-col p-4 pt-5 sm:p-5 sm:pt-6">
                <div className="flex items-center justify-between px-0.5 font-geist text-[12px] text-white/75 sm:text-[13px]">
                  <span>Studio Pass</span>
                  <span className="text-white/40">{year}</span>
                </div>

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

                  <span className="absolute left-2 top-2 h-2 w-2 border-l border-t border-white/20" />
                  <span className="absolute right-2 top-2 h-2 w-2 border-r border-t border-white/20" />
                  <span className="absolute bottom-2 right-2 h-2 w-2 border-b border-r border-white/20" />

                  <span className="absolute bottom-2 left-2 rounded-full bg-brand px-2.5 py-1 font-geist-mono text-[7px] font-medium uppercase tracking-[0.1em] text-ink">
                    Open for projects
                  </span>
                </div>

                <div className="mt-3.5 px-0.5">
                  <p className="font-geist text-[21px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[24px]">
                    ROCKBOTTOM
                  </p>
                  <p className="mt-1.5 font-geist-mono text-[7px] uppercase tracking-[0.24em] text-white/45 sm:text-[7.5px]">
                    Digital Development Studio
                  </p>
                </div>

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
