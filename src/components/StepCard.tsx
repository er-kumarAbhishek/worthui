import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import type { StepConfig, StepOption, WorthData, AcademicMarks } from '../types'
import ProgressBar from './ProgressBar'

// ─── Slide variants ───────────────────────────────────────────────────────────

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:  (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
}

// ─── Sub-components (defined outside StepCard) ────────────────────────────────

// ── Text Input ────────────────────────────────────────────────────────────────

interface TextInputProps {
  value: string
  placeholder: string
  onChange: (v: string) => void
  onEnter: () => void
}

function TextInput({ value, placeholder, onChange, onEnter }: TextInputProps) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { ref.current?.focus() }, [])

  return (
    <input
      ref={ref}
      id="name-input"
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && onEnter()}
      className="w-full px-5 py-4 rounded-2xl text-lg font-semibold bg-slate-50 dark:bg-white/5 border-2 border-slate-100 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 transition-colors"
      autoComplete="off"
    />
  )
}

// ── Age Slider ────────────────────────────────────────────────────────────────

interface AgeInputProps {
  value: number  // 0 = untouched
  onChange: (v: number) => void
  onEnter: () => void
}

const AGE_PRESETS = [18, 21, 23, 25, 28, 30, 35, 42, 50]

function AgeInput({ value, onChange, onEnter }: AgeInputProps) {
  const display = value === 0 ? 25 : value
  const untouched = value === 0

  return (
    <div className="space-y-5">
      {/* Large age display */}
      <div className="text-center select-none">
        <span className={`text-8xl font-black tracking-tighter transition-colors duration-200 ${untouched ? 'text-slate-200 dark:text-slate-700' : 'text-slate-900 dark:text-white'}`}>
          {display}
        </span>
        <span className="text-2xl font-semibold text-slate-400 dark:text-slate-500 ml-2">yrs</span>
        {untouched && (
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            Default · drag slider to set your age
          </p>
        )}
      </div>

      {/* Slider */}
      <div className="px-1">
        <input
          id="age-slider"
          type="range"
          min={13}
          max={70}
          step={1}
          value={display}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
          onKeyDown={(e) => e.key === 'Enter' && onEnter()}
          className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-100 dark:bg-white/10
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-gradient-to-br [&::-webkit-slider-thumb]:from-purple-500 [&::-webkit-slider-thumb]:to-violet-600
            [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-purple-500/40
            [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:active:cursor-grabbing"
          style={{
            background: `linear-gradient(to right, rgb(147 51 234) 0%, rgb(109 40 217) ${((display - 13) / (70 - 13)) * 100}%, rgb(226 232 240) ${((display - 13) / (70 - 13)) * 100}%, rgb(226 232 240) 100%)`,
          }}
        />
        <div className="flex justify-between mt-1.5">
          <span className="text-[10px] text-slate-400 font-medium">13</span>
          <span className="text-[10px] text-slate-400 font-medium">70</span>
        </div>
      </div>

      {/* Quick preset buttons */}
      <div className="grid grid-cols-3 gap-2">
        {AGE_PRESETS.map((age) => (
          <button
            key={age}
            onClick={() => onChange(age)}
            className={`py-2.5 rounded-xl text-sm font-bold border-2 transition-all duration-150 ${
              display === age && !untouched
                ? 'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300'
                : 'border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:border-purple-300 dark:hover:border-purple-500/40'
            }`}
          >
            {age}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Number Input ──────────────────────────────────────────────────────────────

interface NumberInputProps {
  value: number
  prefix?: string
  placeholder: string
  presets?: Array<{ label: string; value: number }>
  onChange: (v: number) => void
  onEnter: () => void
}

function NumberInput({ value, prefix, placeholder, presets, onChange, onEnter }: NumberInputProps) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { ref.current?.focus() }, [])

  return (
    <div className="space-y-4">
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-5 text-2xl font-bold text-slate-400 dark:text-slate-500 pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          ref={ref}
          id="number-input"
          type="number"
          min={0}
          value={value === 0 ? '' : value}
          placeholder={placeholder}
          onChange={(e) => onChange(Math.max(0, parseInt(e.target.value, 10) || 0))}
          onKeyDown={(e) => e.key === 'Enter' && onEnter()}
          className="w-full pl-12 pr-5 py-4 rounded-2xl text-2xl font-black bg-slate-50 dark:bg-white/5 border-2 border-slate-100 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>

      {value > 0 && (
        <p className="text-center text-sm text-slate-400 dark:text-slate-500 font-medium">
          {prefix}{value.toLocaleString('en-IN')}
        </p>
      )}

      {presets && (
        <div className="grid grid-cols-3 gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => onChange(preset.value)}
              className={`py-2.5 px-3 rounded-xl text-sm font-semibold border-2 transition-all duration-150 ${
                value === preset.value
                  ? 'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300'
                  : 'border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:border-purple-300 dark:hover:border-purple-500/40'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Income Input ──────────────────────────────────────────────────────────────

interface IncomeInputProps {
  income: number
  incomeUnit: 'INR' | 'USD'
  onChangeAmount: (v: number) => void
  onChangeUnit: (u: 'INR' | 'USD') => void
  onEnter: () => void
}

const INR_PRESETS = [
  { label: '₹0',    value: 0 },
  { label: '₹3L',   value: 300_000 },
  { label: '₹6L',   value: 600_000 },
  { label: '₹12L',  value: 1_200_000 },
  { label: '₹25L',  value: 2_500_000 },
  { label: '₹50L+', value: 5_000_000 },
]
const USD_PRESETS = [
  { label: '$0',     value: 0 },
  { label: '$10K',   value: 10_000 },
  { label: '$25K',   value: 25_000 },
  { label: '$50K',   value: 50_000 },
  { label: '$100K',  value: 100_000 },
  { label: '$200K+', value: 200_000 },
]

function IncomeInput({ income, incomeUnit, onChangeAmount, onChangeUnit, onEnter }: IncomeInputProps) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { ref.current?.focus() }, [])

  const presets = incomeUnit === 'INR' ? INR_PRESETS : USD_PRESETS
  const prefix  = incomeUnit === 'INR' ? '₹' : '$'
  const locale  = incomeUnit === 'INR' ? 'en-IN' : 'en-US'

  return (
    <div className="space-y-4">
      {/* Currency toggle */}
      <div className="flex gap-2">
        {(['INR', 'USD'] as const).map((unit) => (
          <button
            key={unit}
            onClick={() => onChangeUnit(unit)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-2 transition-all duration-150 ${
              incomeUnit === unit
                ? 'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300'
                : 'border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:border-purple-300 dark:hover:border-purple-500/40'
            }`}
          >
            {unit === 'INR' ? '₹ INR' : '$ USD'}
          </button>
        ))}
      </div>

      <div className="relative flex items-center">
        <span className="absolute left-5 text-2xl font-bold text-slate-400 dark:text-slate-500 pointer-events-none select-none">
          {prefix}
        </span>
        <input
          ref={ref}
          id="income-input"
          type="number"
          min={0}
          value={income === 0 ? '' : income}
          placeholder="0"
          onChange={(e) => onChangeAmount(Math.max(0, parseInt(e.target.value, 10) || 0))}
          onKeyDown={(e) => e.key === 'Enter' && onEnter()}
          className="w-full pl-12 pr-5 py-4 rounded-2xl text-2xl font-black bg-slate-50 dark:bg-white/5 border-2 border-slate-100 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>

      {income > 0 && (
        <div className="text-center">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            {prefix}{income.toLocaleString(locale)}
          </p>
          <p className="text-xs text-purple-500 dark:text-purple-400 mt-0.5">
            {incomeUnit === 'INR'
              ? `≈ $${Math.round(income / 83.5).toLocaleString('en-US')} USD`
              : `≈ ₹${Math.round(income * 83.5).toLocaleString('en-IN')} INR`}
          </p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => onChangeAmount(preset.value)}
            className={`py-2.5 px-3 rounded-xl text-sm font-semibold border-2 transition-all duration-150 ${
              income === preset.value
                ? 'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300'
                : 'border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:border-purple-300 dark:hover:border-purple-500/40'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Academic Marks (NO threshold hints shown) ─────────────────────────────────

interface AcademicMarksInputProps {
  value: AcademicMarks
  onChange: (v: AcademicMarks) => void
}

const MARK_FIELDS: Array<{ key: keyof AcademicMarks; label: string; placeholder: string }> = [
  { key: 'tenth',   label: '10th Marks',        placeholder: 'Enter % (0–100)' },
  { key: 'twelfth', label: '12th Marks',         placeholder: 'Enter % (0–100)' },
  { key: 'highest', label: 'Highest Degree Marks', placeholder: 'Enter % (0–100)' },
]

function AcademicMarksInput({ value, onChange }: AcademicMarksInputProps) {
  const handleChange = (field: keyof AcademicMarks, raw: string) => {
    if (raw === '') { onChange({ ...value, [field]: null }); return }
    const num = parseFloat(raw)
    onChange({ ...value, [field]: isNaN(num) ? null : Math.min(100, Math.max(0, num)) })
  }

  return (
    <div className="space-y-4">
      {/* Subtle optional hint — no threshold values */}
      <p className="text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-white/5 rounded-xl px-4 py-2.5 border border-slate-100 dark:border-white/8">
        💡 All fields are optional. Leave any blank if not applicable.
      </p>

      {MARK_FIELDS.map((field) => {
        const fieldVal = value[field.key]
        return (
          <div key={field.key}>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 tracking-wide uppercase">
              {field.label}
            </label>
            <div className="relative">
              <input
                type="number"
                min={0}
                max={100}
                value={fieldVal ?? ''}
                placeholder={field.placeholder}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className={`w-full px-4 py-3.5 rounded-xl text-lg font-bold border-2 transition-all bg-slate-50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-slate-600 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
                  ${fieldVal !== null
                    ? 'border-purple-400 dark:border-purple-500/70 bg-purple-50/40 dark:bg-purple-500/5 focus:border-purple-500'
                    : 'border-slate-100 dark:border-white/10 focus:border-purple-500 dark:focus:border-purple-400'
                  }`}
              />
              {fieldVal !== null && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-purple-500 dark:text-purple-400">
                  {fieldVal}%
                </span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Single Select ─────────────────────────────────────────────────────────────

interface SingleSelectProps {
  options: StepOption[]
  value: string
  onChange: (v: string) => void
}

function SingleSelect({ options, value, onChange }: SingleSelectProps) {
  return (
    <div className="space-y-2.5">
      {options.map((option, idx) => {
        const isSelected = value === option.id
        return (
          <motion.button
            key={option.id}
            id={`option-${option.id}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.055, duration: 0.25 }}
            onClick={() => onChange(option.id)}
            className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 transition-all duration-200 flex items-center gap-3.5 cursor-pointer
              ${isSelected
                ? 'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-500/10 shadow-md shadow-purple-500/10'
                : 'border-slate-100 dark:border-white/8 bg-slate-50/60 dark:bg-white/[0.03] hover:border-purple-300 dark:hover:border-purple-500/40 hover:bg-purple-50/40 dark:hover:bg-purple-500/5'
              }`}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-xl flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-white/10 shadow-sm">
              {option.emoji}
            </span>
            <div className="flex-1 min-w-0">
              <div className={`font-semibold text-sm transition-colors ${isSelected ? 'text-purple-700 dark:text-purple-300' : 'text-slate-800 dark:text-slate-100'}`}>
                {option.label}
              </div>
              {option.description && (
                <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{option.description}</div>
              )}
            </div>
            <motion.div
              animate={{ opacity: isSelected ? 1 : 0, scale: isSelected ? 1 : 0.5 }}
              transition={{ duration: 0.15 }}
              className="flex-shrink-0"
            >
              <CheckCircle2 size={20} className="text-purple-500 dark:text-purple-400" />
            </motion.div>
          </motion.button>
        )
      })}
    </div>
  )
}

// ── Multi Select ──────────────────────────────────────────────────────────────

interface MultiSelectProps {
  options: StepOption[]
  value: string[]
  maxSelect: number
  onChange: (v: string[]) => void
}

function MultiSelect({ options, value, maxSelect, onChange }: MultiSelectProps) {
  const toggle = (id: string) => {
    if (value.includes(id)) onChange(value.filter((v) => v !== id))
    else if (value.length < maxSelect) onChange([...value, id])
  }

  return (
    <div className="space-y-2.5">
      <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mb-1">
        Selected: {value.length} / {maxSelect}
      </p>
      {options.map((option, idx) => {
        const isSelected = value.includes(option.id)
        const isDisabled = !isSelected && value.length >= maxSelect

        return (
          <motion.button
            key={option.id}
            id={`option-${option.id}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.055, duration: 0.25 }}
            onClick={() => toggle(option.id)}
            disabled={isDisabled}
            className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 transition-all duration-200 flex items-center gap-3.5
              ${isSelected
                ? 'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-500/10 shadow-md shadow-purple-500/10'
                : isDisabled
                ? 'border-slate-100 dark:border-white/5 bg-slate-50/30 dark:bg-white/[0.01] opacity-40 cursor-not-allowed'
                : 'border-slate-100 dark:border-white/8 bg-slate-50/60 dark:bg-white/[0.03] hover:border-purple-300 dark:hover:border-purple-500/40 hover:bg-purple-50/40 dark:hover:bg-purple-500/5 cursor-pointer'
              }`}
            whileHover={!isDisabled ? { scale: 1.01 } : {}}
            whileTap={!isDisabled ? { scale: 0.985 } : {}}
          >
            <div className={`w-5 h-5 rounded-md flex-shrink-0 border-2 flex items-center justify-center transition-all duration-150 ${
              isSelected ? 'border-purple-500 bg-purple-500 dark:border-purple-400 dark:bg-purple-400' : 'border-slate-300 dark:border-white/20'
            }`}>
              {isSelected && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <span className="text-xl flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-white/10 shadow-sm">
              {option.emoji}
            </span>
            <div className="flex-1 min-w-0">
              <div className={`font-semibold text-sm transition-colors ${isSelected ? 'text-purple-700 dark:text-purple-300' : 'text-slate-800 dark:text-slate-100'}`}>
                {option.label}
              </div>
              {option.description && (
                <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{option.description}</div>
              )}
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}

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
            {step.question}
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
            onEnter={onNext}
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
          <NumberInput
            value={currentValue as number}
            prefix={step.prefix}
            placeholder={step.placeholder ?? '0'}
            presets={step.presets}
            onChange={(v) => onUpdate(step.id, v)}
            onEnter={onNext}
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
            onEnter={onNext}
          />
        )}

        {step.type === 'academic-marks' && (
          <AcademicMarksInput
            value={worthData.academicMarks}
            onChange={(v) => onUpdate('academicMarks', v)}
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
