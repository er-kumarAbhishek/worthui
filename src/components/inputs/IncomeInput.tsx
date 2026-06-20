
import ScrollWheel from './ScrollWheel'

interface IncomeInputProps {
  income: number
  incomeUnit: 'INR' | 'USD'
  onChangeAmount: (v: number) => void
  onChangeUnit: (u: 'INR' | 'USD') => void
}

export default function IncomeInput({ income, incomeUnit, onChangeAmount, onChangeUnit }: IncomeInputProps) {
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
