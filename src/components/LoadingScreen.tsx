import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { WorthData, StealthData } from '../types'

interface LoadingScreenProps {
  worthData: WorthData
  stealthData: StealthData
}

export default function LoadingScreen({ worthData, stealthData }: LoadingScreenProps) {
  const [phaseIndex, setPhaseIndex] = useState(0)

  const allPhases = [
    { text: "Establishing neural link...", duration: 800 },
    { text: "Scanning browser telemetry...", duration: 900 }
  ]

  if (stealthData.isLateNight) {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    allPhases.push({ text: `Processing at ${timeStr}... why are you awake stressing about money?`, duration: 1800 })
  }
  if (stealthData.isLowRam) {
    allPhases.push({ text: "Detecting <4GB RAM... calculating your worth on a literal toaster...", duration: 1800 })
  }
  if (stealthData.isSlowNetwork) {
    allPhases.push({ text: "Downloading bank APIs over a 3G connection... embarrassing.", duration: 1800 })
  }

  if (worthData.phone === 'iphone') {
    allPhases.push({ text: "Apple ecosystem detected. Adding 'Overpriced Coffee' penalty...", duration: 1800 })
  } else if (worthData.phone === 'android') {
    allPhases.push({ text: "Android detected. Green bubble energy...", duration: 1800 })
  } else {
    allPhases.push({ text: `Detecting device payload... Wait, you're on ${worthData.phone}?`, duration: 1500 })
  }

  allPhases.push({ text: "Finalizing your actual worth...", duration: 600 })

  const phases = allPhases

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    const runPhase = (index: number) => {
      if (index >= phases.length - 1) return
      timeoutId = setTimeout(() => {
        setPhaseIndex(index + 1)
        runPhase(index + 1)
      }, phases[index].duration)
    }
    // Only kick off once on mount
    runPhase(0)
    
    return () => clearTimeout(timeoutId)
  }, [stealthData])

  return (
    <motion.div
      key="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950 p-6 text-center"
    >
      <div className="relative flex flex-col items-center max-w-md w-full">
        {/* Glow behind the spinner */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/20 blur-2xl rounded-full" />
        
        {/* Spinner */}
        <div className="relative mb-10">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
            className="w-16 h-16 border-4 border-slate-800 rounded-full border-t-purple-500"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-2 border-4 border-slate-800/50 rounded-full border-b-violet-400"
          />
        </div>

        <div className="h-16 flex items-center justify-center">
          <AnimatePresence>
            <motion.p
              key={phaseIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-lg md:text-xl font-mono text-green-500 font-bold tracking-tight drop-shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-glitch"
            >
              {phases[phaseIndex]?.text || ''}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-1.5 bg-slate-800 rounded-full mt-8 overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: phases.reduce((acc, p) => acc + p.duration, 0) / 1000, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-purple-600 via-violet-400 to-purple-600"
          />
        </div>
      </div>
    </motion.div>
  )
}
