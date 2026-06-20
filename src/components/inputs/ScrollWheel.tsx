import { useRef, useEffect } from 'react'

interface ScrollWheelProps {
  options: { label: string; value: number | string }[]
  value: number | string
  onChange: (val: number | string) => void
  width?: string
}

export default function ScrollWheel({ options, value, onChange, width = 'w-[200px] mx-auto' }: ScrollWheelProps) {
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