import ScrollWheel from './ScrollWheel'

interface DebtInputProps {
  value: number
  incomeUnit: 'INR' | 'USD'
  onChange: (v: number) => void
}

export default function DebtInput({ value, incomeUnit, onChange }: DebtInputProps) {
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
