import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'elite-motors-car-state'

export const DEFAULT_CAR = {
  name: 'Aurora GT SUV',
  tagline: 'The Summit of Modern Luxury',
  basePrice: 68500,
  discountPct: 12,
  badges: ['Limited Launch Offer', 'AWD', '2026 Model Year'],
  specs: [
    { label: 'Engine', value: '3.0L Twin-Turbo V6' },
    { label: 'Power', value: '456 hp' },
    { label: '0–100 km/h', value: '4.8s' },
    { label: 'Top Speed', value: '250 km/h' },
    { label: 'Drivetrain', value: 'AWD' },
    { label: 'Seats', value: '5' },
  ],
}

const DEFAULT_IMAGES = {
  heroQuarter: null,
  sideProfile: null,
  rearQuarter: null,
  interior: null,
}

function loadInitialState() {
  if (typeof window === 'undefined') return { car: DEFAULT_CAR, images: DEFAULT_IMAGES }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { car: DEFAULT_CAR, images: DEFAULT_IMAGES }
    const parsed = JSON.parse(raw)
    return {
      car: { ...DEFAULT_CAR, ...parsed.car },
      images: { ...DEFAULT_IMAGES, ...parsed.images },
    }
  } catch {
    return { car: DEFAULT_CAR, images: DEFAULT_IMAGES }
  }
}

const CarContext = createContext(null)

export function CarProvider({ children }) {
  const [{ car, images }, setState] = useState(loadInitialState)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ car, images }))
  }, [car, images])

  const updateCar = (partial) => {
    setState((prev) => ({ ...prev, car: { ...prev.car, ...partial } }))
  }

  const setImage = (shotId, dataUrl) => {
    setState((prev) => ({ ...prev, images: { ...prev.images, [shotId]: dataUrl } }))
  }

  const resetCar = () => {
    setState({ car: DEFAULT_CAR, images: DEFAULT_IMAGES })
  }

  const discountedPrice = Math.round(car.basePrice * (1 - car.discountPct / 100))

  const value = { car, images, updateCar, setImage, resetCar, discountedPrice }

  return <CarContext.Provider value={value}>{children}</CarContext.Provider>
}

export function useCar() {
  const ctx = useContext(CarContext)
  if (!ctx) throw new Error('useCar must be used within a CarProvider')
  return ctx
}
