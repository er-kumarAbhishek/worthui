import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import type { StepConfig, StepOption, WorthData, AcademicMarks } from '../types'


interface GooglyDef {
  question: string
  options: StepOption[]
}

const GOOGLY_DEFS: Record<string, GooglyDef> = {
  bonus: {
    question: 'A rich uncle dies and leaves you ₹10 Lakhs. Next move?',
    options: [
      { id: 'index',  label: 'Index/Mutual Funds (Boring but rich)', emoji: '📈' },
      { id: 'fd',     label: 'Fixed Deposit (Safe & sleeping)',      emoji: '🏦' },
      { id: 'gold',   label: 'Gold/Jewellery (Classic flex)',        emoji: '✨' },
      { id: 'crypto', label: 'Crypto Options (Living on edge)',      emoji: '🎢' },
      { id: 'debt',   label: 'Pay off Debt (Smartest move)',         emoji: '💸', description: 'Selecting this disables other options' },
    ],
  },
  housing: {
    question: "What's the current real estate trauma?",
    options: [
      { id: '3bhk',    label: '3 BHK/Penthouse (Royalty)',         emoji: '🏰' },
      { id: '1-2bhk',  label: '1-2 BHK (Standard)',                emoji: '🏠' },
      { id: 'parents', label: 'Living with Parents (Free food)',   emoji: '👨‍👩‍👧' },
      { id: 'pg',      label: 'Sharing PG (Character building)',   emoji: '🛏️' },
    ],
  },
  sip: {
    question: 'Do you actually know what a SIP is, or do you just nod?',
    options: [
      { id: 'yes', label: 'Yes (Fin-fluencer victim)',    emoji: '📊' },
      { id: 'no',  label: 'No (What is a mutual fund?)', emoji: '🤷' },
    ],
  },
  passport: {
    question: 'How many stamps on the passport?',
    options: [
      { id: '0',   label: '0 (Domestic champion)', emoji: '🇮🇳' },
      { id: '1-3', label: '1-3 (Bali/Dubai basic)', emoji: '🌴' },
      { id: '3+',  label: '3+ (Mr. Worldwide)',    emoji: '🌍' },
    ],
  },
  domestic: {
    question: 'How many states have you visited?',
    options: [
      { id: '0',   label: '0 (Homebody)', emoji: '🏠' },
      { id: '1-3', label: '1-3 (Casual traveler)', emoji: '🎒' },
      { id: '3+',  label: '3+ (Wanderlust)',    emoji: '🗺️' },
    ],
  },
  hotel: {
    question: 'Do you steal hotel toiletries?',
    options: [
      { id: 'yes', label: 'Yes (It is free estate)', emoji: '🧴' },
      { id: 'no',  label: 'No (I have standards)', emoji: '🧼' },
    ],
  },
  travel: {
    question: 'How do you escape your city?',
    options: [
      { id: 'flight', label: 'Flight (Lounge lurker)',           emoji: '✈️' },
      { id: 'train',  label: 'Train (IRCTC warrior)',            emoji: '🚂' },
      { id: 'car',    label: 'Car (Road trip aesthetic)',        emoji: '🚗' },
      { id: 'bus',    label: 'Bus (Sleeper coach survivor)',     emoji: '🚌' },
    ],
  },
  food: {
    question: "What's the Zomato/Swiggy relationship looking like?",
    options: [
      { id: 'everyday', label: 'Every day (Wallet crying)',       emoji: '🍔' },
      { id: 'weekends', label: 'Weekends only (Balanced)',        emoji: '🍱' },
      { id: 'home',     label: 'Home food only (Peak savings)',   emoji: '🍲' },
    ],
  },
  mental: {
    question: 'Current mental health strategy?',
    options: [
      { id: 'therapy', label: 'Paid Therapy (Rich & healing)',    emoji: '🛋️' },
      { id: 'friends', label: 'Trauma dumping on friends',        emoji: '🗣️' },
      { id: 'repress', label: "'It is what it is' (Repression)",  emoji: '😶' },
    ],
  },
  screen: {
    question: 'Average daily screen time?',
    options: [
      { id: '12+', label: '12+ hrs (iPad kid)',                  emoji: '📱' },
      { id: '6-10', label: '6-10 hrs (Average addict)',          emoji: '👀' },
      { id: '<4',   label: '<4 hrs (Liar or enlightened)',       emoji: '🧘' },
    ],
  },
  uno: {
    question: 'Can you survive a game of UNO without crying?',
    options: [
      { id: 'yes', label: 'Yes (Friendship destroyer)', emoji: '🂡' },
      { id: 'no',  label: 'No (Living under a rock)',   emoji: '😭' },
    ],
  },
  degree: {
    question: 'What kind of graduate are you?',
    options: [
      { id: 'doctor', label: 'Doctor (God complex & rich)', emoji: '👨‍⚕️' },
      { id: 'engineer', label: 'Engineer (Traumatized & coding)', emoji: '💻' },
      { id: 'normal', label: 'Normal (Chose peace)', emoji: '☮️' },
    ],
  },
};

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

// ─── ScrollWheel ─────────────────────────────────────────────────────────────

interface ScrollWheelProps {
  options: { label: string; value: number | string }[]
  value: number | string
  onChange: (val: number | string) => void
  width?: string
}

function ScrollWheel({ options, value, onChange, width = 'w-[200px] mx-auto' }: ScrollWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const ITEM_HEIGHT = 48 // h-12

  useEffect(() => {
    if (!containerRef.current) return
    const idx = options.findIndex((o) => o.value === value)
    if (idx !== -1) {
      containerRef.current.scrollTop = idx * ITEM_HEIGHT
    }
  }, [value, options])

  const handleScroll = () => {
    if (!containerRef.current) return
    const scrollTop = containerRef.current.scrollTop
    const index = Math.round(scrollTop / ITEM_HEIGHT)
    if (index >= 0 && index < options.length) {
      const selected = options[index].value
      if (selected !== value) {
        onChange(selected)
      }
    }
  }

  return (
    <div 
      className={`relative ${width} h-[200px] overflow-hidden rounded-3xl bg-white/20 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 shadow-inner`}
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)'
      }}
    >
      {/* Center Selection Highlights (iOS style lines) */}
      <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 h-12 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-slate-300 dark:bg-white/20"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-slate-300 dark:bg-white/20"></div>
      </div>
      
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full overflow-y-scroll snap-y snap-mandatory select-none"
        style={{ 
          scrollBehavior: 'smooth',
          scrollbarWidth: 'none',     // Firefox
          msOverflowStyle: 'none'     // IE 10+
        }}
      >
        {/* Hide webkit scrollbar inline using a style block */}
        <style dangerouslySetInnerHTML={{__html: `::-webkit-scrollbar { display: none; }`}} />

        {/* Top Padding (centers first item) */}
        <div style={{ height: 'calc(50% - 24px)' }} className="snap-start" />
        
        {options.map((opt, i) => {
          const isActive = value === opt.value
          return (
            <div 
              key={i} 
              className={`h-12 flex items-center justify-center snap-center transition-all duration-300 ease-out ${
                isActive 
                  ? 'text-3xl sm:text-4xl font-extrabold opacity-100 text-slate-900 dark:text-white scale-110' 
                  : 'text-2xl opacity-40 text-slate-500 dark:text-slate-400 font-semibold scale-90'
              }`}
            >
              {opt.label}
            </div>
          )
        })}
        
        {/* Bottom Padding (centers last item) */}
        <div style={{ height: 'calc(50% - 24px)' }} className="snap-start" />
      </div>
    </div>
  )
}

// ── Age Input ────────────────────────────────────────────────────────────────

interface AgeInputProps {
  value: number
  onChange: (v: number) => void
}

function AgeInput({ value, onChange }: AgeInputProps) {
  const display = value === 0 ? 21 : value

  useEffect(() => {
    if (value === 0) {
      onChange(21)
    }
  }, [value, onChange])

  const options = Array.from({ length: 100 - 15 + 1 }, (_, i) => ({
    label: String(i + 15),
    value: i + 15
  }))

  return (
    <div className="space-y-4">
      <div className="text-center">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Select Age (yrs)</span>
      </div>
      <ScrollWheel options={options} value={display} onChange={(v) => onChange(Number(v))} />
    </div>
  )
}

// ── Debt Input ──────────────────────────────────────────────────────────────

interface DebtInputProps {
  value: number
  incomeUnit: 'INR' | 'USD'
  onChange: (v: number) => void
}

function DebtInput({ value, incomeUnit, onChange }: DebtInputProps) {
  const prefix = incomeUnit === 'INR' ? '₹' : '$'
  const step = incomeUnit === 'INR' ? 1_00_000 : 10_000
  const max = incomeUnit === 'INR' ? 5_00_00_000 : 5_000_000 // up to 5 Cr or 5 Million

  const options = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => {
    const val = i * step
    let label = ''
    if (val === 0) label = `${prefix}0`
    else if (incomeUnit === 'INR') {
      label = val >= 10000000 ? `${prefix}${val/10000000}Cr` : `${prefix}${val/100000}L`
    } else {
      label = val >= 1000000 ? `${prefix}${val/1000000}M` : `${prefix}${val/1000}k`
    }
    return { label, value: val }
  })

  return (
    <div className="space-y-4">
      <div className="text-center">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Total Debt</span>
        <p className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
          {prefix}{value.toLocaleString(incomeUnit === 'INR' ? 'en-IN' : 'en-US')}
        </p>
      </div>
      <ScrollWheel options={options} value={value} onChange={(v) => onChange(Number(v))} />
    </div>
  )
}

// ── Income Input ──────────────────────────────────────────────────────────────

interface IncomeInputProps {
  income: number
  incomeUnit: 'INR' | 'USD'
  onChangeAmount: (v: number) => void
  onChangeUnit: (u: 'INR' | 'USD') => void
}

function IncomeInput({ income, incomeUnit, onChangeAmount, onChangeUnit }: IncomeInputProps) {
  const prefix = incomeUnit === 'INR' ? '₹' : '$'
  const step = incomeUnit === 'INR' ? 1_00_000 : 10_000
  const max = incomeUnit === 'INR' ? 5_00_00_000 : 5_000_000

  const options = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => {
    const val = i * step
    let label = ''
    if (val === 0) label = `${prefix}0`
    else if (incomeUnit === 'INR') {
      label = val >= 10000000 ? `${prefix}${val/10000000}Cr` : `${prefix}${val/100000}L`
    } else {
      label = val >= 1000000 ? `${prefix}${val/1000000}M` : `${prefix}${val/1000}k`
    }
    return { label, value: val }
  })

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

      <div className="text-center mt-2">
        <p className="text-2xl font-bold text-slate-900 dark:text-white">
          {prefix}{income.toLocaleString(incomeUnit === 'INR' ? 'en-IN' : 'en-US')}
        </p>
      </div>

      <ScrollWheel options={options} value={income} onChange={(v) => onChangeAmount(Number(v))} />
    </div>
  )
}

// ── Academic Marks (NO threshold hints shown) ─────────────────────────────────

interface AcademicMarksInputProps {
  value: AcademicMarks
  education: string
  onChange: (v: AcademicMarks) => void
}

function AcademicMarksInput({ value, education, onChange }: AcademicMarksInputProps) {
  const isHighSchool = education === 'high-school'
  
  const options = Array.from({ length: 100 - 35 + 1 }, (_, i) => ({
    label: `${i + 35}%`,
    value: i + 35
  }))

  const handleChange = (field: keyof AcademicMarks, val: number) => {
    onChange({ ...value, [field]: val })
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-white/5 rounded-xl px-4 py-2.5 border border-slate-100 dark:border-white/8">
        💡 Scroll to select your marks. Default is 75%.
      </p>

      <div className="flex gap-2">
        <div className="flex-1 flex flex-col gap-2">
          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase text-center">10th</label>
          <ScrollWheel 
            options={options} 
            value={value.tenth ?? 75} 
            onChange={(v) => handleChange('tenth', Number(v))} 
            width="w-full"
          />
        </div>
        
        <div className="flex-1 flex flex-col gap-2">
          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase text-center">12th</label>
          <ScrollWheel 
            options={options} 
            value={value.twelfth ?? 75} 
            onChange={(v) => handleChange('twelfth', Number(v))} 
            width="w-full"
          />
        </div>

        {!isHighSchool && (
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase text-center">Degree</label>
            <ScrollWheel 
              options={options} 
              value={value.highest ?? 75} 
              onChange={(v) => handleChange('highest', Number(v))} 
              width="w-full"
            />
          </div>
        )}
      </div>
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


// ── Wildcard Input (For Bonus Googly) ────────────────────────────────────────

interface WildcardInputProps {
  options: StepOption[]
  value: string[]
  maxSelect: number
  hasDebt: boolean
  onChange: (v: string[]) => void
}

function WildcardInput({ options, value, maxSelect, hasDebt, onChange }: WildcardInputProps) {
  const toggle = (id: string) => {
    if (id === 'debt') {
      if (value.includes('debt')) onChange([])
      else onChange(['debt'])
      return
    }
    
    if (value.includes('debt')) return // disabled
    
    if (value.includes(id)) onChange(value.filter((v) => v !== id))
    else if (value.length < maxSelect) onChange([...value, id])
  }

  return (
    <div className="space-y-2.5">
      <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mb-1">
        Selected: {value.length} / {maxSelect}
      </p>
      {options.map((option, idx) => {
        if (option.id === 'debt' && !hasDebt) return null
        
        const isSelected = value.includes(option.id)
        const isDebtSelected = value.includes('debt')
        const isDisabled = (!isSelected && value.length >= maxSelect) || (isDebtSelected && option.id !== 'debt')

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
