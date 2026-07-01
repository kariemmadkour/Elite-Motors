import { useState } from 'react'
import { CarProvider } from './context/CarContext'
import Navbar from './components/Navbar'
import HeroSUV from './components/HeroSUV'
import AssetRulebook from './components/AssetRulebook'
import FinanceCalculator from './components/FinanceCalculator'
import AdminPortal from './components/AdminPortal'

function App() {
  const [adminOpen, setAdminOpen] = useState(false)

  return (
    <CarProvider>
      <div className="min-h-screen bg-obsidian">
        <Navbar adminOpen={adminOpen} onToggleAdmin={() => setAdminOpen((v) => !v)} />
        <main>
          <HeroSUV />
          <AssetRulebook />
          <FinanceCalculator />
        </main>
        <footer className="border-t border-white/5 bg-charcoal py-10 text-center text-xs text-white/30">
          &copy; {new Date().getFullYear()} Elite Motors. All rights reserved.
        </footer>
        <AdminPortal open={adminOpen} onClose={() => setAdminOpen(false)} />
      </div>
    </CarProvider>
  )
}

export default App
