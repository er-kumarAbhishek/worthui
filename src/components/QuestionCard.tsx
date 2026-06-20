import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'

// ─── Types ──────────────────────────────────────────────────────────────────

interface Option {
  id: string
  label: string
  emoji: string
  description: string
}

export interface QuestionCardProps {
  selectedAnswer: string | null
  onSelect: (answer: string) => void
  onSubmit: () => void
}

// ─── Constants ───────────────────────────────────────────────────────────────

const OPTIONS: Option[] = [
  {
    id: 'student',
    label: 'Student',
    emoji: '🎓',
    description: 'Building the foundations of something great',
  },
  {
    id: 'employed',
    label: 'Employed',
    emoji: '💼',
    description: 'Climbing the ladder, one rung at a time',
  },
  {
    id: 'unemployed',
    label: 'Unemployed',
    emoji: '🔍',
    description: 'Between chapters — the best ones are ahead',
  },
  {
    id: 'entrepreneur',
    label: 'Entrepreneur / Independent Creator',
    emoji: '🚀',
    description: 'Writing your own rules, carving your own path',
  },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function QuestionCard({
  selectedAnswer,
  onSelect,
  onSubmit,
}: QuestionCardProps) {
  return (
    <motion.div
      key="question-card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50, scale: 0.95 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-[520px]"
    >
      {/* Glass card */}
      <div className="bg-white/75 dark:bg-white/[0.04] backdrop-blur-2xl rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-2xl shadow-slate-200/60 dark:shadow-black/50 p-7 md:p-10">

        {/* Header */}
        <div className="mb-7">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.2em] text-purple-600 dark:text-purple-400 uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            Worth Calculator · Step 1 of 2
          </span>

          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
            What is your<br />
            <span className="bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-500 dark:from-purple-400 dark:via-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">
              current status?
            </span>
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            Choose the option that best describes where you are right now.
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {OPTIONS.map((option, index) => {
            const isSelected = selectedAnswer === option.id

            return (
              <motion.button
                key={option.id}
                id={`option-${option.id}`}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.07, duration: 0.3 }}
                onClick={() => onSelect(option.id)}
                className={`
                  w-full text-left px-4 py-4 rounded-2xl border-2 transition-all duration-200
                  flex items-center gap-4 group cursor-pointer
                  ${isSelected
                    ? 'border-purple-500 dark:border-purple-400 bg-purple-50 dark:bg-purple-500/10 shadow-lg shadow-purple-500/15'
                    : 'border-slate-100 dark:border-white/8 bg-slate-50/60 dark:bg-white/[0.03] hover:border-purple-300 dark:hover:border-purple-500/40 hover:bg-purple-50/40 dark:hover:bg-purple-500/5'
                  }
                `}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
              >
                {/* Emoji */}
                <span
                  className="text-2xl flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-white/10 shadow-sm"
                  role="img"
                  aria-label={option.label}
                >
                  {option.emoji}
                </span>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div
                    className={`font-semibold text-sm md:text-base transition-colors leading-tight ${
                      isSelected
                        ? 'text-purple-700 dark:text-purple-300'
                        : 'text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {option.label}
                  </div>
                  <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 leading-snug">
                    {option.description}
                  </div>
                </div>

                {/* Check icon */}
                <motion.div
                  animate={{ opacity: isSelected ? 1 : 0, scale: isSelected ? 1 : 0.5 }}
                  transition={{ duration: 0.18 }}
                  className="flex-shrink-0"
                >
                  <CheckCircle2 size={22} className="text-purple-500 dark:text-purple-400" />
                </motion.div>
              </motion.button>
            )
          })}
        </div>

        {/* Submit button — slides in when an option is selected */}
        <AnimatePresence>
          {selectedAnswer && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="mt-5"
            >
              <motion.button
                id="calculate-worth-btn"
                onClick={onSubmit}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold text-sm md:text-base shadow-xl shadow-purple-500/30 hover:shadow-purple-500/40 transition-all duration-200 flex items-center justify-center gap-2.5 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Calculate My Worth</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                >
                  <ArrowRight size={18} />
                </motion.span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
