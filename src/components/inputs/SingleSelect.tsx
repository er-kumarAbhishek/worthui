import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import type { StepOption } from '../../types'

interface SingleSelectProps {
  options: StepOption[]
  value: string
  onChange: (v: string) => void
}

export default function SingleSelect({ options, value, onChange }: SingleSelectProps) {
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
