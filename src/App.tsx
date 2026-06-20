import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import StepCard from './components/StepCard'
import ResultCard from './components/ResultCard'
import { STEPS } from './steps'
import { calculateWorth } from './engine/calculateWorth'
import type { WorthData, WorthResult } from './types'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateGuestId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return 'Guest-' + Array.from({ length: 4 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('')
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
  academicMarks: { tenth: null, twelfth: null, highest: null },
  realEstate:    '',
  phone:         '',
  debt:          0,
  exes:          '',
  toxicTrait:    [],
  transport:     '',
}

// ─── App ──────────────────────────────────────────────────────────────────────

function App() {
  const [stepIndex,   setStepIndex]   = useState<number>(0)
  const [worthData,   setWorthData]   = useState<WorthData>(DEFAULT_WORTH_DATA)
  const [worthResult, setWorthResult] = useState<WorthResult | null>(null)
  const [showResult,  setShowResult]  = useState<boolean>(false)
  const [isDarkMode,  setIsDarkMode]  = useState<boolean>(true)
  const [receiptId,   setReceiptId]   = useState<string>('')
  const [direction,   setDirection]   = useState<number>(1)

  // Apply / remove the `dark` class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleUpdate = useCallback(
    (field: keyof WorthData, value: WorthData[keyof WorthData]) => {
      setWorthData((prev) => ({ ...prev, [field]: value }))
    },
    []
  )

  const handleNext = useCallback(() => {
    if (stepIndex < STEPS.length - 1) {
      setDirection(1)
      setStepIndex((prev) => prev + 1)
    } else {
      // Last step — resolve name, run engine, show result
      setWorthData((prev) => {
        const finalData: WorthData = {
          ...prev,
          name: prev.name.trim() || generateGuestId(),
        }
        // Calculate synchronously with the resolved data
        const result = calculateWorth(finalData)
        setWorthResult(result)
        return finalData
      })
      setReceiptId(generateReceiptId())
      setShowResult(true)
    }
  }, [stepIndex])

  const handleReset = useCallback(() => {
    setDirection(1)
    setStepIndex(0)
    setWorthData(DEFAULT_WORTH_DATA)
    setWorthResult(null)
    setShowResult(false)
    setReceiptId('')
  }, [])

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <Layout isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode((p) => !p)}>
      <AnimatePresence mode="wait" custom={direction}>
        {showResult && worthResult ? (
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
            step={STEPS[stepIndex]}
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
