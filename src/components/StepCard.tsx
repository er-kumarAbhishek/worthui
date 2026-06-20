
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { GOOGLY_DEFS } from '../data/googlyDefs'
import TextInput from './inputs/TextInput'
import ProgressBar from './ProgressBar'
import AgeInput from './inputs/AgeInput'
import DebtInput from './inputs/DebtInput'
import IncomeInput from './inputs/IncomeInput'
import AcademicMarksInput from './inputs/AcademicMarksInput'
import SingleSelect from './inputs/SingleSelect'
import MultiSelect from './inputs/MultiSelect'
import WildcardInput from './inputs/WildcardInput'
import type { StepConfig, WorthData } from '../types'


// ─── Slide variants ───────────────────────────────────────────────────────────

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:  (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
}

// ─── Sub-components (defined outside StepCard) ────────────────────────────────

// ── Text Input ────────────────────────────────────────────────────────────────

// ─── ScrollWheel ─────────────────────────────────────────────────────────────

// ── Age Input ────────────────────────────────────────────────────────────────

// ── Debt Input ──────────────────────────────────────────────────────────────

// ── Income Input ──────────────────────────────────────────────────────────────

// ── Academic Marks (NO threshold hints shown) ─────────────────────────────────

// ── Single Select ─────────────────────────────────────────────────────────────

// ── Multi Select ──────────────────────────────────────────────────────────────

// ── Wildcard Input (For Bonus Googly) ────────────────────────────────────────

// ─── Main StepCard ────────────────────────────────────────────────────────────

export interface StepCardProps {
  step: StepConfig
  stepIndex: number
  totalSteps: number
  worthData: WorthData
  direction: number
  onUpdate: (field: keyof WorthData, value: WorthData[keyof WorthData]) => void
  onNext: () => void
}

export default function StepCard({
  step, stepIndex, totalSteps, worthData, direction, onUpdate, onNext,
}: StepCardProps) {
  const currentValue = worthData[step.id]
  const isLastStep = stepIndex === totalSteps - 1

  // Auto-advance: update value then advance after selection animation
  const handleAutoSelect = (value: string) => {
    onUpdate(step.id, value)
    setTimeout(onNext, 280)
  }

  // Show Next button logic:
  // – Never show for autoAdvance steps (they self-advance)
  // – Always show for alwaysEnabled steps
  // – Show for single/multi-select only after a choice is made
  const showNext = (() => {
    if (step.autoAdvance) return false
    if (step.alwaysEnabled) return true
    if (step.type === 'single-select') return typeof currentValue === 'string' && currentValue !== ''
    if (step.type === 'multi-select') return Array.isArray(currentValue) && (currentValue as string[]).length > 0
    return true
  })()

  return (
    <motion.div
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-[520px]"
    >
      <ProgressBar current={stepIndex + 1} total={totalSteps} />

      <div className="mt-3 bg-white/75 dark:bg-white/[0.04] backdrop-blur-2xl rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-2xl shadow-slate-200/60 dark:shadow-black/50 p-7 md:p-9">

        {/* Header */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.2em] text-purple-600 dark:text-purple-400 uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            Worth Calculator · {stepIndex + 1} / {totalSteps}
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
            {step.type === 'wildcard' && worthData.activeGoogly !== '' ? GOOGLY_DEFS[worthData.activeGoogly].question : step.question}
          </h1>
          {step.subtitle && (
            <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              {step.subtitle}
            </p>
          )}
        </div>

        {/* Dynamic input area */}
        {step.type === 'text' && (
          <TextInput
            value={worthData.name}
            placeholder={step.placeholder ?? 'Type here...'}
            onChange={(v) => onUpdate('name', v)}
            onEnter={onNext}
          />
        )}

        {step.type === 'age' && (
          <AgeInput
            value={worthData.age}
            onChange={(v) => onUpdate('age', v)}
          />
        )}

        {step.type === 'single-select' && step.options && (
          <SingleSelect
            options={step.options}
            value={currentValue as string}
            onChange={step.autoAdvance ? handleAutoSelect : (v) => onUpdate(step.id, v)}
          />
        )}

        {step.type === 'number' && (
          <DebtInput
            value={currentValue as number}
            incomeUnit={worthData.incomeUnit}
            onChange={(v) => onUpdate(step.id, v)}
          />
        )}

        {step.type === 'multi-select' && step.options && (
          <MultiSelect
            options={step.options}
            value={currentValue as string[]}
            maxSelect={step.maxSelect ?? 2}
            onChange={(v) => onUpdate(step.id, v)}
          />
        )}

        {step.type === 'income' && (
          <IncomeInput
            income={worthData.income}
            incomeUnit={worthData.incomeUnit}
            onChangeAmount={(v) => onUpdate('income', v)}
            onChangeUnit={(u) => onUpdate('incomeUnit', u)}
          />
        )}

        {step.type === 'academic-marks' && (
          <AcademicMarksInput
            value={worthData.academicMarks}
            education={worthData.education}
            onChange={(v) => onUpdate('academicMarks', v)}
          />
        )}

                {step.type === 'wildcard' && worthData.activeGoogly === 'bonus' && (
          <WildcardInput
            options={GOOGLY_DEFS['bonus'].options}
            value={worthData.wildcard}
            maxSelect={2}
            hasDebt={worthData.debt > 0}
            onChange={(v) => onUpdate('wildcard', v)}
          />
        )}

        {step.type === 'wildcard' && worthData.activeGoogly !== 'bonus' && worthData.activeGoogly !== '' && (
          <SingleSelect
            options={GOOGLY_DEFS[worthData.activeGoogly].options}
            value={worthData.googlyAnswer}
            onChange={(v) => {
              onUpdate('googlyAnswer', v)
              setTimeout(onNext, 280)
            }}
          />
        )}

        {/* Next / Submit button — hidden for autoAdvance steps */}
        <AnimatePresence>
          {showNext && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22 }}
              className="mt-6"
            >
              <motion.button
                id={isLastStep ? 'calculate-worth-btn' : 'next-btn'}
                onClick={onNext}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold text-sm shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-200 flex items-center justify-center gap-2.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {isLastStep ? (
                  <><span>Calculate My Worth</span><span className="text-base">✨</span></>
                ) : (
                  <>
                    <span>Next</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                    >
                      <ArrowRight size={17} />
                    </motion.span>
                  </>
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
