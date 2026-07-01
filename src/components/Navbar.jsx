import { LayoutDashboard, Sparkles } from 'lucide-react'

export default function Navbar({ adminOpen, onToggleAdmin }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-obsidian/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#hot-offer" className="flex items-center gap-2 font-display text-xl tracking-wide text-white">
          <Sparkles size={18} className="text-gold" />
          Elite <span className="text-gradient-gold">Motors</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          <a href="#hot-offer" className="transition hover:text-white">Hot Offer</a>
          <a href="#rulebook" className="transition hover:text-white">Asset Rules</a>
          <a href="#finance" className="transition hover:text-white">Financing</a>
        </nav>
        <button
          type="button"
          onClick={onToggleAdmin}
          className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gold-light transition hover:bg-gold/20"
        >
          <LayoutDashboard size={14} />
          {adminOpen ? 'Close Admin' : 'Admin Portal'}
        </button>
      </div>
    </header>
  )
}
