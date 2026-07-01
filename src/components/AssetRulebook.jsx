import { motion } from 'framer-motion'
import { AlertTriangle, Crop, FileImage, Ruler } from 'lucide-react'
import { GLOBAL_RULES, REQUIRED_SHOTS } from '../data/assetRules'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function AssetRulebook() {
  return (
    <section id="rulebook" className="relative bg-charcoal py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neon-soft">
            <Ruler size={14} /> Technical Framework
          </span>
          <h2 className="mt-6 font-display text-4xl text-white sm:text-5xl">Photo Asset Upload Rulebook</h2>
          <p className="mt-4 text-white/60">
            Every future car swap must follow this spec exactly — it's what keeps the hero animation, tire
            padding, and specs transition perfectly aligned regardless of which vehicle is featured.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {REQUIRED_SHOTS.map((shot, i) => (
            <motion.div
              key={shot.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="rounded-2xl border border-white/10 bg-graphite/60 p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg text-white">{shot.label}</h3>
                <span className="shrink-0 rounded-full bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold-light">
                  {shot.aspect}
                </span>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex gap-3">
                  <FileImage size={16} className="mt-0.5 shrink-0 text-neon-soft" />
                  <div>
                    <dt className="text-white/40">Angle</dt>
                    <dd className="text-white/80">{shot.angle}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Crop size={16} className="mt-0.5 shrink-0 text-neon-soft" />
                  <div>
                    <dt className="text-white/40">Format &amp; Weight</dt>
                    <dd className="text-white/80">{shot.format} &middot; max {shot.maxKb}KB</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Ruler size={16} className="mt-0.5 shrink-0 text-neon-soft" />
                  <div>
                    <dt className="text-white/40">Padding Rule</dt>
                    <dd className="text-white/80">{shot.padding}</dd>
                  </div>
                </div>
              </dl>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/50">{shot.usage}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl border border-gold/20 bg-gold/5 p-6"
        >
          <div className="flex items-center gap-2 text-gold-light">
            <AlertTriangle size={18} />
            <h3 className="font-display text-lg">Global Compliance Rules</h3>
          </div>
          <ul className="mt-4 grid gap-3 text-sm text-white/70 sm:grid-cols-2">
            {GLOBAL_RULES.map((rule) => (
              <li key={rule} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {rule}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
