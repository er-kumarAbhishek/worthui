import { motion } from 'framer-motion'
import type { StepOption } from '../../types'

interface WildcardInputProps {
  options: StepOption[]
  value: string[]
  maxSelect: number
  hasDebt: boolean
  onChange: (v: string[]) => void
}

export default function WildcardInput({ options, value, maxSelect, hasDebt, onChange }: WildcardInputProps) {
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
