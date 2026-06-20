import { useEffect } from 'react'
import ScrollWheel from './ScrollWheel'

interface AgeInputProps {
  value: number
  onChange: (v: number) => void
}

export default function AgeInput({ value, onChange }: AgeInputProps) {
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
