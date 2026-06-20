import { motion } from 'framer-motion'
import { RefreshCcw, Share2 } from 'lucide-react'
import type { WorthData, WorthResult } from '../types'

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ResultCardProps {
  worthData: WorthData
  worthResult: WorthResult
  receiptId: string
  onReset: () => void
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const STATUS_LABELS: Record<string, string> = {
  student:      'Student',
  employed:     'Employed',
  unemployed:   'Free Agent',
  entrepreneur: 'Entrepreneur',
}

const PHONE_LABELS: Record<string, string> = {
  iphone:  'iPhone 🍎',
  android: 'Android 🤖',
}

const EDUCATION_LABELS: Record<string, string> = {
  'high-school': 'High School 🏫',
  bachelors:     "Bachelor's 📜",
  masters:       "Master's 🧠",
  phd:           'PhD 🔬',
}

const REALESTATE_LABELS: Record<string, string> = {
  land: '1+ Land Plot 🌍',
  flat: '1+ Flat / House 🏠',
  none: 'No Property 🏗️',
}

const TRANSPORT_LABELS: Record<string, string> = {
  '4-wheeler': '4-Wheeler 🚗',
  '2-wheeler': '2-Wheeler 🏍️',
  cab:         'Cab / Uber 🚕',
  public:      'Public Transport 🚇',
}

const EXES_LABELS: Record<string, string> = {
  '0':   'None 😇',
  '1-2': '1 – 2 😏',
  '3+':  '3+ 💀',
}

function formatINR(n: number): string {
  if (n === 0) return '₹0'
  return '₹' + n.toLocaleString('en-IN')
}

// ─── Animation helpers ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

// ─── Sub-component: Receipt Row ───────────────────────────────────────────────

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      variants={rowVariants}
      className="flex items-center justify-between py-2.5 border-b border-dashed border-slate-200 dark:border-white/10 last:border-0"
    >
      <span className="text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500">
        {label}
      </span>
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 text-right max-w-[55%]">
        {value}
      </span>
    </motion.div>
  )
}

// ─── ResultCard ───────────────────────────────────────────────────────────────

export default function ResultCard({ worthData, worthResult, receiptId, onReset }: ResultCardProps) {
  const displayName = worthData.name || 'Guest'
  const toxicLabel  = worthData.toxicTrait.length > 0
    ? worthData.toxicTrait.join(' + ')
    : 'None'
  const marksLabel = (() => {
    const { tenth, twelfth, highest } = worthData.academicMarks
    const parts = [
      tenth   !== null ? `10th: ${tenth}%`   : null,
      twelfth !== null ? `12th: ${twelfth}%` : null,
      highest !== null ? `Deg: ${highest}%`  : null,
    ].filter(Boolean)
    return parts.length > 0 ? parts.join(' · ') : 'Not provided'
  })()

  return (
    <motion.div
      key="result-card"
      initial={{ opacity: 0, scale: 0.92, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -30 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-[420px]"
    >
      {/* ── The Receipt Card ── */}
      <div className="relative bg-[#0c0c16] dark:bg-[#0c0c16] bg-white rounded-3xl overflow-hidden shadow-2xl shadow-purple-900/30 border border-white/10">

        {/* Serrated top edge effect */}
        <div
          className="h-4 w-full"
          style={{
            background: 'radial-gradient(circle at 50% -1px, transparent 6px, #0c0c16 6px)',
            backgroundSize: '14px 12px',
            backgroundRepeat: 'repeat-x',
          }}
        />

        {/* Gradient header band */}
        <div className="relative px-8 pt-2 pb-6 text-center">
          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-32 bg-purple-600/20 blur-3xl pointer-events-none" />

          {/* Logo mark */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 180 }}
            className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-violet-600 shadow-lg shadow-purple-600/40 mb-4"
          >
            <span className="text-white text-xl font-black">W</span>
          </motion.div>

          {/* Receipt header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="relative z-10"
          >
            <p className="text-[9px] tracking-[0.35em] font-bold uppercase text-purple-400 mb-1">
              Worth Calculator
            </p>
            <p className="text-[9px] tracking-[0.25em] text-slate-500">
              DIGITAL SELF-WORTH RECEIPT
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-white/10 mx-6" />

        {/* Name + Title */}
        <div className="px-8 py-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs font-bold tracking-[0.25em] uppercase text-slate-500 mb-1"
          >
            Issued to
          </motion.p>

          <motion.h2
            id="receipt-name"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-2xl font-black text-white tracking-tight mb-4"
          >
            {displayName.toUpperCase()}
          </motion.h2>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
          >
            <h3
              id="result-title"
              className="text-3xl md:text-4xl font-black tracking-tighter bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent leading-tight"
            >
              {worthResult.archetype}
            </h3>
            <p className="text-[10px] text-slate-500 italic mt-2 leading-relaxed px-2">
              &ldquo;{worthResult.tagline}&rdquo;
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-white/10 mx-6" />

        {/* Net Worth */}
        <div className="px-8 py-5 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-[9px] tracking-[0.3em] font-bold uppercase text-slate-500 mb-2"
          >
            Estimated Net Worth
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p
              id="worth-usd"
              className="text-4xl font-black text-white tracking-tight"
            >
              {worthResult.formattedUSD}
            </p>
            <p
              id="worth-inr"
              className="text-lg font-bold text-purple-400 mt-0.5"
            >
              {worthResult.formattedINR}
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-white/10 mx-6" />

        {/* Data rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="px-8 py-4"
        >
          <ReceiptRow label="Status"      value={(STATUS_LABELS[worthData.status] ?? worthData.status) || '—'} />
          <ReceiptRow label="Income"      value={`${worthData.incomeUnit === 'INR' ? '₹' : '$'}${worthData.income.toLocaleString(worthData.incomeUnit === 'INR' ? 'en-IN' : 'en-US')} ${worthData.incomeUnit}`} />
          <ReceiptRow label="Education"   value={EDUCATION_LABELS[worthData.education] ?? '—'} />
          <ReceiptRow label="Marks"       value={marksLabel} />
          <ReceiptRow label="Real Estate" value={REALESTATE_LABELS[worthData.realEstate] ?? '—'} />
          <ReceiptRow label="Device"      value={PHONE_LABELS[worthData.phone] ?? '—'} />
          <ReceiptRow label="Loan / Debt" value={formatINR(worthData.debt)} />
          <ReceiptRow label="Exes Dumped" value={EXES_LABELS[worthData.exes] ?? '—'} />
          <ReceiptRow label="Digital Vice" value={toxicLabel} />
          <ReceiptRow label="Transport"   value={TRANSPORT_LABELS[worthData.transport] ?? '—'} />
        </motion.div>

        {/* Divider */}
        <div className="border-t border-dashed border-white/10 mx-6" />

        {/* Footer — Receipt ID + Watermark */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="px-8 py-5"
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-[9px] tracking-[0.25em] font-bold uppercase text-slate-600">
              Receipt ID
            </p>
            <p
              id="receipt-id"
              className="text-[11px] font-black tracking-widest text-purple-400"
            >
              {receiptId}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[9px] tracking-[0.15em] text-slate-600 font-medium">
              ShowMyWorth.app
            </p>
            <p className="text-[9px] text-slate-600">
              {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
          </div>
        </motion.div>

        {/* Serrated bottom edge */}
        <div
          className="h-4 w-full"
          style={{
            background: 'radial-gradient(circle at 50% 101%, transparent 6px, #0c0c16 6px)',
            backgroundSize: '14px 12px',
            backgroundRepeat: 'repeat-x',
          }}
        />
      </div>

      {/* Action buttons — outside the receipt card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 }}
        className="flex gap-3 mt-4"
      >
        <button
          id="share-btn"
          className="flex-1 py-3.5 px-4 rounded-2xl bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 text-slate-700 dark:text-slate-300 font-semibold text-sm transition-colors flex items-center justify-center gap-2 border border-slate-200 dark:border-white/10 backdrop-blur-sm"
        >
          <Share2 size={15} />
          Share
        </button>

        <button
          id="start-over-btn"
          onClick={onReset}
          className="flex-1 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all flex items-center justify-center gap-2"
        >
          <RefreshCcw size={15} />
          Start Over
        </button>
      </motion.div>
    </motion.div>
  )
}
