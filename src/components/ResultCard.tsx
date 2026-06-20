import { useRef } from 'react'
import { motion } from 'framer-motion'
import { RefreshCcw } from 'lucide-react'
import { toPng } from 'html-to-image'
import type { WorthData, WorthResult } from '../types'

export interface ResultCardProps {
  worthData: WorthData
  worthResult: WorthResult
  receiptId: string
  onReset: () => void
}

export default function ResultCard({ worthData, worthResult, receiptId, onReset }: ResultCardProps) {
  const displayName = worthData.name || `GUEST-${receiptId}`
  const cardRef = useRef<HTMLDivElement>(null)

  const downloadForInsta = async () => {
    if (!cardRef.current) return
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 })
      const link = document.createElement('a')
      link.download = 'MyWorth_Receipt.png'
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Failed to export image', err)
    }
  }

  const shareToWhatsApp = () => {
    const text = `I just got rated as ${worthResult.archetype} with a net worth of ${worthResult.formattedINR}. Check your worth before you talk to me: https://showmyworth.app`
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <motion.div
      key="result-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-[400px] flex flex-col items-center"
    >
      {/* The Aesthetic Black Card */}
      <div 
        ref={cardRef}
        className="relative w-full aspect-[4/5] bg-gray-900 rounded-[2rem] border border-gray-700/50 shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col p-8 justify-between"
      >
        {/* Subtle Glow Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-amber-500/10 blur-3xl pointer-events-none rounded-full" />

        {/* Top Row: Header Watermark */}
        <div className="relative z-10 flex justify-center items-start w-full">
          <span className="text-[9px] tracking-[0.3em] font-bold text-gray-600 uppercase">
            showmyworth.vercel.app
          </span>
        </div>

        {/* Middle Content: Name, Worth, Archetype, Tagline */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center flex-1 py-4">
          
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-black text-white tracking-tighter leading-tight mb-2"
          >
            {displayName.toUpperCase()}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 to-yellow-500 bg-clip-text text-transparent mb-8"
          >
            {worthResult.archetype}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-1 mb-6"
          >
            {worthResult.isGareeb ? (
              <p className="text-5xl sm:text-6xl font-black text-white tracking-tight leading-tight">
                Chal bhaag gareeb
              </p>
            ) : (
              <>
                <p className={`text-5xl sm:text-6xl font-black tracking-tight ${worthResult.isNegative ? 'text-red-500' : 'text-white'}`}>
                  {worthResult.formattedUSD}
                </p>
                <p className={`text-xl font-bold ${worthResult.isNegative ? 'text-red-400' : 'text-gray-500'}`}>
                  {worthResult.formattedINR}
                </p>
              </>
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xs sm:text-sm text-gray-400 italic px-4 leading-relaxed max-w-[280px]"
          >
            "{worthResult.tagline}"
          </motion.p>
        </div>

        {/* Bottom Row: Footer / UUID */}
        <div className="relative z-10 flex justify-end w-full">
          <span className="font-mono text-xs text-gray-500 tracking-wider">
            RECEIPT #{receiptId}
          </span>
        </div>
      </div>

      {/* Action buttons — strictly outside the aesthetic card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col gap-3 w-full mt-8"
      >
        <div className="flex gap-3 w-full">
          <button
            onClick={downloadForInsta}
            className="flex-1 py-4 px-2 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 hover:opacity-90 active:scale-95 text-white font-bold text-[13px] sm:text-sm shadow-lg shadow-pink-500/30 transition-all flex items-center justify-center gap-1.5"
          >
            📸 Save for IG Story
          </button>

          <button
            onClick={shareToWhatsApp}
            className="flex-1 py-4 px-2 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white font-bold text-[13px] sm:text-sm shadow-lg shadow-[#25D366]/30 transition-all flex items-center justify-center gap-1.5"
          >
            💬 Flex on WhatsApp
          </button>
        </div>

        <button
          onClick={onReset}
          className="w-full mt-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 font-semibold text-sm transition-colors flex items-center justify-center gap-2 border border-white/5"
        >
          <RefreshCcw size={15} />
          Start Over
        </button>
      </motion.div>
    </motion.div>
  )
}
