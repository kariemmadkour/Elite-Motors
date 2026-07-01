import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Flame } from 'lucide-react'
import { useCar } from '../context/CarContext'
import SUVIllustration from './SUVIllustration'

const HEAVY_SPRING = { stiffness: 55, damping: 20, mass: 1.4 }
const TILT_SPRING = { stiffness: 70, damping: 16, mass: 0.6 }

export default function HeroSUV() {
  const sectionRef = useRef(null)
  const { car, images, discountedPrice } = useCar()

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  const rawX = useTransform(scrollYProgress, [0, 0.55, 1], ['2%', '30%', '54%'])
  const rawY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])
  const rawScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.82, 1.18, 0.72])
  const rawRotate = useTransform(scrollYProgress, [0, 1], [-8, 3])

  const carX = useSpring(rawX, HEAVY_SPRING)
  const carY = useSpring(rawY, HEAVY_SPRING)
  const carScale = useSpring(rawScale, HEAVY_SPRING)
  const carRotate = useSpring(rawRotate, HEAVY_SPRING)

  const headlineOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0])
  const headlineX = useTransform(scrollYProgress, [0, 0.3], ['0%', '-16%'])

  const specsOpacity = useTransform(scrollYProgress, [0.5, 0.74], [0, 1])
  const specsX = useTransform(scrollYProgress, [0.5, 0.8], [60, 0])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), TILT_SPRING)
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), TILT_SPRING)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const heroImage = images.heroQuarter

  return (
    <section ref={sectionRef} id="hot-offer" className="relative h-[260vh]">
      <div
        className="sticky top-0 h-screen w-full overflow-hidden bg-obsidian"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-neon/10 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />

        <motion.div
          style={{ opacity: headlineOpacity, x: headlineX }}
          className="absolute left-6 top-24 z-20 max-w-xl px-2 sm:left-12 sm:top-32"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            <Flame size={14} className="text-gold" /> Hot Offer &middot; Ends Soon
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-7xl">
            The All-New
            <br />
            <span className="text-gradient-gold">{car.name}</span>
          </h1>
          <p className="mt-5 max-w-md text-base text-white/60 sm:text-lg">{car.tagline}</p>

          <div className="mt-8 flex flex-wrap items-end gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/40">Hot offer price</div>
              <div className="font-display text-3xl text-gold-light">${discountedPrice.toLocaleString()}</div>
            </div>
            <div className="pb-1 text-white/30 line-through">${car.basePrice.toLocaleString()}</div>
            <div className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-obsidian">-{car.discountPct}%</div>
          </div>

          <a
            href="#finance"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-dark to-gold px-7 py-3.5 text-sm font-semibold text-obsidian transition hover:brightness-110"
          >
            Calculate Your Installment <ArrowRight size={16} />
          </a>

          <div className="mt-10 flex items-center gap-2 text-xs text-white/40">
            <span className="animate-pulse-glow">&#9660;</span> Scroll to watch it glide
          </div>
        </motion.div>

        <motion.div
          style={{
            x: carX,
            y: carY,
            scale: carScale,
            rotate: carRotate,
            rotateX: tiltX,
            rotateY: tiltY,
            transformPerspective: 1400,
          }}
          className="absolute left-1/2 top-1/2 w-[78vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
        >
          {heroImage ? (
            <img src={heroImage} alt={car.name} className="w-full" />
          ) : (
            <SUVIllustration className="w-full" />
          )}
        </motion.div>

        <motion.div
          style={{ opacity: specsOpacity, x: specsX }}
          className="absolute right-4 top-1/2 z-20 w-[92vw] max-w-sm -translate-y-1/2 rounded-2xl border border-white/10 bg-charcoal/80 p-6 shadow-2xl backdrop-blur-xl sm:right-12"
        >
          <div className="text-xs uppercase tracking-widest text-gold-light">Full Specification</div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {car.specs.map((spec) => (
              <div key={spec.label}>
                <div className="text-[11px] uppercase tracking-wide text-white/40">{spec.label}</div>
                <div className="mt-1 font-display text-lg text-white">{spec.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {car.badges.map((b) => (
              <span key={b} className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] text-gold-light">
                {b}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
      </div>
    </section>
  )
}
