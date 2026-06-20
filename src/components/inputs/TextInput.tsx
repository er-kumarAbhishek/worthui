import { useRef, useEffect } from 'react'

interface TextInputProps {
  value: string
  placeholder: string
  onChange: (v: string) => void
  onEnter: () => void
}

export default function TextInput({ value, placeholder, onChange, onEnter }: TextInputProps) {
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
