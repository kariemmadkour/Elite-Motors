import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, RotateCcw, UploadCloud, X } from 'lucide-react'
import { useCar } from '../context/CarContext'
import { REQUIRED_SHOTS } from '../data/assetRules'
import { validateAsset } from '../utils/validateAsset'

function AssetUploadRow({ shot }) {
  const { images, setImage } = useCar()
  const [warnings, setWarnings] = useState([])
  const [status, setStatus] = useState('idle')

  const currentImage = images[shot.id]

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setStatus('checking')
    const result = await validateAsset(file, shot)
    setWarnings(result.warnings)
    setStatus(result.valid ? 'valid' : 'invalid')
    setImage(shot.id, result.dataUrl)
  }

  return (
    <div className="rounded-xl border border-white/10 bg-charcoal/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white">{shot.label}</div>
          <div className="text-xs text-white/40">{shot.format} &middot; {shot.aspect} &middot; max {shot.maxKb}KB</div>
        </div>
        {currentImage && (
          <img src={currentImage} alt="" className="h-10 w-16 shrink-0 rounded object-contain bg-black/40" />
        )}
      </div>

      <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 bg-white/5 py-2.5 text-xs text-white/60 transition hover:border-gold/40 hover:text-white">
        <UploadCloud size={14} />
        {status === 'checking' ? 'Checking asset…' : 'Upload replacement image'}
        <input type="file" accept="image/png,image/webp,image/jpeg" className="hidden" onChange={handleFile} />
      </label>

      {status === 'valid' && (
        <div className="mt-2 flex items-center gap-2 text-xs text-emerald-400">
          <CheckCircle2 size={14} /> Passes all rulebook checks.
        </div>
      )}
      {status === 'invalid' && (
        <ul className="mt-2 space-y-1">
          {warnings.map((w) => (
            <li key={w} className="flex items-start gap-2 text-xs text-amber-400">
              <AlertTriangle size={14} className="mt-0.5 shrink-0" /> {w}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function AdminPortal({ open, onClose }) {
  const { car, updateCar, resetCar } = useCar()
  const [form, setForm] = useState(car)

  const handleChange = (field) => (e) => {
    const raw = e.target.value
    const value = field === 'basePrice' || field === 'discountPct' ? Number(raw) : raw
    const next = { ...form, [field]: value }
    setForm(next)
    updateCar({ [field]: value })
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 220, damping: 30 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md overflow-y-auto border-l border-white/10 bg-obsidian p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-white">Admin Portal</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/10 p-2 text-white/60 transition hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-1 text-xs text-white/40">
              Changes sync to the live customer-facing site instantly.
            </p>

            <section className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-light">Hot Offer Car Controller</h3>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="text-xs text-white/50">Model Name</label>
                  <input
                    value={form.name}
                    onChange={handleChange('name')}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-graphite/60 px-3 py-2 text-sm text-white outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/50">Tagline</label>
                  <input
                    value={form.tagline}
                    onChange={handleChange('tagline')}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-graphite/60 px-3 py-2 text-sm text-white outline-none focus:border-gold/50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-white/50">Base Price (USD)</label>
                    <input
                      type="number"
                      value={form.basePrice}
                      onChange={handleChange('basePrice')}
                      className="mt-1 w-full rounded-lg border border-white/10 bg-graphite/60 px-3 py-2 text-sm text-white outline-none focus:border-gold/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/50">Discount (%)</label>
                    <input
                      type="number"
                      value={form.discountPct}
                      onChange={handleChange('discountPct')}
                      className="mt-1 w-full rounded-lg border border-white/10 bg-graphite/60 px-3 py-2 text-sm text-white outline-none focus:border-gold/50"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  resetCar()
                  setForm(car)
                }}
                className="mt-4 flex items-center gap-2 text-xs text-white/40 transition hover:text-white"
              >
                <RotateCcw size={13} /> Reset to defaults
              </button>
            </section>

            <section className="mt-10">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-light">Asset Validator Simulator</h3>
              <p className="mt-1 text-xs text-white/40">
                Every upload is checked against the Photo Asset Rulebook automatically.
              </p>
              <div className="mt-4 space-y-3">
                {REQUIRED_SHOTS.map((shot) => (
                  <AssetUploadRow key={shot.id} shot={shot} />
                ))}
              </div>
            </section>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
