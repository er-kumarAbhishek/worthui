import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import StepCard from './components/StepCard'
import ResultCard from './components/ResultCard'
import LoadingScreen from './components/LoadingScreen'
import { STEPS } from './steps'
import { calculateWorth } from './engine/calculateWorth'
import type { WorthData, WorthResult, StealthData } from './types'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateGuestId(): string {
  const num = Math.floor(Math.random() * (99999 - 15000 + 1)) + 15000
  return `GUEST-#${num}`
}

function generateReceiptId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return '#' + Array.from({ length: 6 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('')
}

// ─── Default State ────────────────────────────────────────────────────────────

const DEFAULT_WORTH_DATA: WorthData = {
  name:          '',
  age:           0,
  status:        '',
  income:        0,
  incomeUnit:    'INR',
  education:     '',
  academicMarks: { tenth: 75, twelfth: 75, highest: 75 },
  realEstate:    '',
  phone:         '',
  debt:          0,
  exes:          '',
  toxicTrait:    [],
  transport:     '',
  wildcard:      [],
  googlyAnswer:  '',
  activeGoogly:  '',
}

type GooglyId = WorthData['activeGoogly']

function selectGoogly(education: string): GooglyId {
  const isGrad = education === 'bachelors' || education === 'masters' || education === 'phd'

  // The 11 generic googlies
  const generics: GooglyId[] = [
    'bonus', 'housing', 'sip', 'passport', 'domestic', 
    'hotel', 'travel', 'food', 'mental', 'screen', 'uno'
  ]

  type Entry = [GooglyId, number]
  const entries: Entry[] = []

  if (isGrad) {
    // Degree flex gets 35% total
    // The 11 generics split the remaining 65% (5.909% each)
    const genericWeight = 65 / generics.length
    generics.forEach(g => entries.push([g, genericWeight]))
    entries.push(['degree', 35])
  } else {
    // High School or below: Generics split 100%, degrees get 0%
    const genericWeight = 100 / generics.length
    generics.forEach(g => entries.push([g, genericWeight]))
  }

  const total = entries.reduce((sum, [, w]) => sum + w, 0)
  let rand = Math.random() * total
  for (const [id, weight] of entries) {
    rand -= weight
    if (rand <= 0) return id
  }
  return 'bonus'
}

// ─── App ──────────────────────────────────────────────────────────────────────

function App() {
  const [stepIndex,   setStepIndex]   = useState<number>(0)
  const [guestId,     setGuestId]     = useState<string>(generateGuestId)
  const [worthData,   setWorthData]   = useState<WorthData>(DEFAULT_WORTH_DATA)
  const [worthResult, setWorthResult] = useState<WorthResult | null>(null)
  const [showResult,  setShowResult]  = useState<boolean>(false)
  const [isDarkMode,  setIsDarkMode]  = useState<boolean>(true)
  const [receiptId,   setReceiptId]   = useState<string>('')
  const [direction,   setDirection]   = useState<number>(1)
  const [isCalculating, setIsCalculating] = useState<boolean>(false)
  const [stealthData, setStealthData] = useState<StealthData>({
    isLateNight: false,
    isLowRam: false,
    isSlowNetwork: false
  })

  // Apply / remove the `dark` class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  // Auto-detect device
  useEffect(() => {
    const ua = navigator.userAgent
    let detectedPhone = 'desktop'
    if (/iPhone|iPad|iPod/i.test(ua)) {
      detectedPhone = 'iphone'
    } else if (/Android/i.test(ua)) {
      detectedPhone = 'android'
    }
    setWorthData(prev => ({ ...prev, phone: detectedPhone }))
  }, [])

  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleUpdate = useCallback(
    (field: keyof WorthData, value: WorthData[keyof WorthData]) => {
      setWorthData((prev) => ({ ...prev, [field]: value }))
    },
    []
  )

  const handleNext = useCallback(() => {
    // Pre-select the googly question just before the last step renders (education is known by now)
    if (stepIndex === STEPS.length - 2) {
      setWorthData(prev =>
        prev.activeGoogly ? prev : { ...prev, activeGoogly: selectGoogly(prev.education) }
      )
    }
    if (stepIndex < STEPS.length - 1) {
      setDirection(1)
      setStepIndex((prev) => prev + 1)
    } else {
      // Last step — resolve name, run engine, show result
      setWorthData((prev) => {
        const finalData: WorthData = {
          ...prev,
          name: prev.name.trim() || guestId,
        }
        // Calculate synchronously with the resolved data
        const result = calculateWorth(finalData)
        setWorthResult(result)
        return finalData
      })
      // Silent Stealth Data Extraction (JIT check right before calculation)
      const hours = new Date().getHours()
      const isLateNight = hours >= 1 && hours <= 5
      
      let isLowRam = false
      try {
        if ((navigator as any).deviceMemory && (navigator as any).deviceMemory <= 4) isLowRam = true
      } catch(e) {}

      let isSlowNetwork = false
      try {
        const conn = (navigator as any).connection
        if (conn && (conn.effectiveType === '2g' || conn.effectiveType === '3g')) isSlowNetwork = true
      } catch(e) {}

      const newStealth = { isLateNight, isLowRam, isSlowNetwork }
      setStealthData(newStealth)

      // Calculate dynamic duration
      let duration = 800 + 900 + 600 // Base: 2300
      if (newStealth.isLateNight) duration += 1800
      if (newStealth.isLowRam) duration += 1800
      if (newStealth.isSlowNetwork) duration += 1800
      duration += 1800 // Phone specific
      
      setReceiptId(generateReceiptId())
      setIsCalculating(true)
      setTimeout(() => {
        setIsCalculating(false)
        setShowResult(true)
      }, duration)
    }
  }, [stepIndex, guestId])

  const handleReset = useCallback(() => {
    setDirection(1)
    setStepIndex(0)
    setWorthData(DEFAULT_WORTH_DATA)
    setWorthResult(null)
    setShowResult(false)
    setReceiptId('')
    setGuestId(generateGuestId())
    setIsCalculating(false)
  }, [])

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <Layout isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode((p) => !p)}>
      <AnimatePresence mode="wait" custom={direction}>
        {isCalculating ? (
          <LoadingScreen key="loading" worthData={worthData} stealthData={stealthData} />
        ) : showResult && worthResult ? (
          <ResultCard
            key="result"
            worthData={worthData}
            worthResult={worthResult}
            receiptId={receiptId}
            onReset={handleReset}
          />
        ) : (
          <StepCard
            key={`step-${stepIndex}`}
            step={{
              ...STEPS[stepIndex],
              placeholder: STEPS[stepIndex].id === 'name' ? `e.g. ${guestId}` : STEPS[stepIndex].placeholder
            }}
            stepIndex={stepIndex}
            totalSteps={STEPS.length}
            worthData={worthData}
            direction={direction}
            onUpdate={handleUpdate}
            onNext={handleNext}
            />
          )}
      </AnimatePresence>
    </Layout>
  )
}

export default App
