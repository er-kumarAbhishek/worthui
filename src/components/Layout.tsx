import React from 'react'
import ThemeToggle from './ThemeToggle'

interface LayoutProps {
  isDarkMode: boolean
  onToggleTheme: () => void
  children: React.ReactNode
}

export default function Layout({ isDarkMode, onToggleTheme, children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070711] relative flex items-center justify-center p-4 transition-colors duration-500 overflow-hidden">

      {/* Ambient background orbs */}
      <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-purple-400/20 dark:bg-purple-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] rounded-full bg-violet-400/20 dark:bg-violet-600/10 blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] left-[-5%] w-[300px] h-[300px] rounded-full bg-indigo-400/10 dark:bg-indigo-600/10 blur-3xl pointer-events-none" />

      {/* Theme Toggle — fixed top-right */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
      </div>

      {/* Branding — top-left */}
      <div className="fixed top-5 left-5 z-50 flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-600 to-violet-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
          <span className="text-white text-xs font-black">W</span>
        </div>
        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 hidden sm:block">
          ShowMyWorth
        </span>
      </div>

      {/* Main content */}
      <main className="relative z-10 w-full flex items-center justify-center">
        {children}
      </main>
    </div>
  )
}
