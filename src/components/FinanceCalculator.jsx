import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, Calculator, Landmark } from 'lucide-react'
import { BANKS } from '../data/banks'
import { useCar } from '../context/CarContext'

function computeLoan({ price, downPayment, termMonths, bank }) {
  const principal = Math.max(price - downPayment, 0)
  const monthlyRate = bank.rate / 100 / 12
  const n = termMonths

  const monthlyInstallment =
    monthlyRate === 0
      ? principal / n
      : (principal * monthlyRate * (1 + monthlyRate) ** n) / ((1 + monthlyRate) ** n - 1)

  const processingFee = principal * (bank.fee / 100)
  const totalPayments = monthlyInstallment * n
  const totalInterest = totalPayments - principal
  const totalLoanCost = totalPayments + processingFee

  return { principal, monthlyInstallment, processingFee, totalInterest, totalLoanCost }
}

const currency = (n) =>
  n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export default function FinanceCalculator() {
  const { car, discountedPrice } = useCar()

  const [price, setPrice] = useState(discountedPrice)
  const [downPayment, setDownPayment] = useState(Math.round(discountedPrice * 0.2))
  const [termMonths, setTermMonths] = useState(36)
  const [bankId, setBankId] = useState(BANKS[0].id)

  useEffect(() => {
    setPrice(discountedPrice)
    setDownPayment(Math.round(discountedPrice * 0.2))
  }, [discountedPrice])

  const bank = BANKS.find((b) => b.id === bankId) ?? BANKS[0]

  const result = useMemo(
    () => computeLoan({ price, downPayment, termMonths, bank }),
    [price, downPayment, termMonths, bank],
  )

  const maxDown = Math.max(price - 1000, 0)

  return (
    <section id="finance" className="relative bg-obsidian py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            <Calculator size={14} /> Financing
          </span>
          <h2 className="mt-6 font-display text-4xl text-white sm:text-5xl">Installment &amp; Bank Calculator</h2>
          <p className="mt-4 text-white/60">
            Priced for the <span className="text-gold-light">{car.name}</span> hot offer. Adjust your terms and
            pick a bank to see your real installment instantly.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-8 rounded-2xl border border-white/10 bg-graphite/50 p-6 sm:p-8">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="price" className="text-white/60">Car Price</label>
                <span className="font-display text-lg text-gold-light">{currency(price)}</span>
              </div>
              <input
                id="price"
                type="range"
                min={20000}
                max={200000}
                step={500}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                style={{ accentColor: '#d4af37' }}
                className="w-full cursor-pointer"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="down" className="text-white/60">Down Payment</label>
                <span className="font-display text-lg text-gold-light">{currency(downPayment)}</span>
              </div>
              <input
                id="down"
                type="range"
                min={0}
                max={maxDown}
                step={500}
                value={Math.min(downPayment, maxDown)}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                style={{ accentColor: '#d4af37' }}
                className="w-full cursor-pointer"
              />
              <div className="mt-1 text-xs text-white/40">
                {((downPayment / price) * 100 || 0).toFixed(0)}% of car price
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="term" className="text-white/60">Loan Term</label>
                <span className="font-display text-lg text-gold-light">{termMonths} months</span>
              </div>
              <input
                id="term"
                type="range"
                min={12}
                max={60}
                step={6}
                value={termMonths}
                onChange={(e) => setTermMonths(Number(e.target.value))}
                style={{ accentColor: '#d4af37' }}
                className="w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-white/40">
                <span>12 mo</span>
                <span>60 mo</span>
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2 text-sm text-white/60">
                <Landmark size={16} /> Choose Your Bank
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {BANKS.map((b) => {
                  const selected = b.id === bankId
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBankId(b.id)}
                      className={`relative rounded-xl border p-4 text-left transition ${
                        selected
                          ? 'border-gold bg-gold/10 shadow-[0_0_0_1px_rgba(212,175,55,0.4)]'
                          : 'border-white/10 bg-charcoal/60 hover:border-white/20'
                      }`}
                    >
                      {selected && (
                        <BadgeCheck size={18} className="absolute right-3 top-3 text-gold" />
                      )}
                      <div className="text-xs font-semibold uppercase tracking-wide text-neon-soft">{b.tag}</div>
                      <div className="mt-1 font-display text-lg text-white">{b.name}</div>
                      <div className="mt-3 flex justify-between text-xs text-white/50">
                        <span>Rate: <span className="text-white">{b.rate}%</span></span>
                        <span>Fee: <span className="text-white">{b.fee}%</span></span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <motion.div
            key={`${bankId}-${price}-${downPayment}-${termMonths}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col justify-between rounded-2xl border border-gold/25 bg-gradient-to-b from-graphite/80 to-charcoal/80 p-6 sm:p-8"
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-white/40">Estimated Monthly Installment</div>
              <div className="mt-2 font-display text-5xl text-gradient-gold">{currency(result.monthlyInstallment)}</div>
              <div className="mt-1 text-xs text-white/40">per month for {termMonths} months via {bank.name}</div>
            </div>

            <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-white/50">Loan Principal</dt>
                <dd className="font-semibold text-white">{currency(result.principal)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-white/50">Processing Fee</dt>
                <dd className="font-semibold text-white">{currency(result.processingFee)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-white/50">Total Interest Payable</dt>
                <dd className="font-semibold text-white">{currency(result.totalInterest)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <dt className="text-white/70">Total Loan Cost</dt>
                <dd className="font-display text-xl text-gold-light">{currency(result.totalLoanCost)}</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
