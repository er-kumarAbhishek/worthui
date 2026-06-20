import type { WorthData, WorthResult } from '../types'

// ─── Constants ────────────────────────────────────────────────────────────────

const USD_TO_INR = 83.5
const MIN_WORTH_INR = 50_000

// ─── Formatting helpers ───────────────────────────────────────────────────────

function formatINR(n: number): string {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

function formatUSD(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US')
}

// ─── Main Engine ─────────────────────────────────────────────────────────────

export function calculateWorth(data: WorthData): WorthResult {

  // ── Step 1: Normalize income to INR ────────────────────────────────────────
  const incomeINR =
    data.incomeUnit === 'USD' ? data.income * USD_TO_INR : data.income

  // ── Step 2: Status-based base worth ────────────────────────────────────────
  let base: number
  switch (data.status) {
    case 'employed':
      base = incomeINR * 2.0
      break
    case 'entrepreneur':
      base = incomeINR * 2.3
      break
    case 'student':
      base = 40_00_000   // ₹40,00,000
      break
    case 'unemployed':
    default:
      base = 12_00_000   // ₹12,00,000
      break
  }

  // ── Step 3: Subtract debt, floor at minimum ─────────────────────────────────
  let worth = Math.max(base - data.debt, MIN_WORTH_INR)

  // ── Step 3.5: Age multiplier ───────────────────────────────────────────────
  const effectiveAge = data.age === 0 ? 25 : data.age
  if (effectiveAge < 23) {
    worth *= 1.4
  } else if (effectiveAge <= 30) {
    worth *= 1.5
  } else if (effectiveAge <= 40) {
    worth *= 1.0
  } else {
    worth *= 0.75
  }


  // Real Estate
  const realEstateMap: Record<string, number> = {
    land: 1.5,
    flat: 1.2,
    none: 0.8,
  }
  worth *= realEstateMap[data.realEstate] ?? 1.0

  // Education level
  const educationMap: Record<string, number> = {
    'high-school': 1.0,
    bachelors:     1.1,
    masters:       1.2,
    phd:           1.3,
  }
  worth *= educationMap[data.education] ?? 1.0

  // Phone
  worth *= data.phone === 'iphone' ? 1.3 : 1.0

  // Transport
  const transportMap: Record<string, number> = {
    '4-wheeler': 1.5,
    '2-wheeler': 1.1,
    cab:         0.9,
    public:      0.7,
  }
  worth *= transportMap[data.transport] ?? 1.0

  // Exes dumped
  const exesMap: Record<string, number> = {
    '1-2': 1.25,
    '0':   0.8,
    '3+':  0.7,
  }
  worth *= exesMap[data.exes] ?? 0.8

  // Digital drugs — multiply per each selected app
  const appMap: Record<string, number> = {
    'x-reddit':  1.1,
    'linkedin':  0.8,
    'instagram': 0.7,
    'crypto':    0.5,
  }
  for (const app of data.toxicTrait) {
    worth *= appMap[app] ?? 1.0
  }

  // ── Step 5: Academic marks multiplier ─────────────────────────────────────
  const { tenth, twelfth, highest } = data.academicMarks
  const MARKERS = { tenth: 75, twelfth: 70, highest: 65 }

  let academicMultiplier = 1.0

  if (tenth !== null) {
    academicMultiplier += tenth > MARKERS.tenth ? 0.1 : -0.1
  }
  if (twelfth !== null) {
    academicMultiplier += twelfth > MARKERS.twelfth ? 0.1 : -0.1
  }
  if (highest !== null) {
    academicMultiplier += highest > MARKERS.highest ? 0.1 : -0.1
  }

  // All-three bonus: every score beats its marker
  const allProvided = tenth !== null && twelfth !== null && highest !== null
  if (allProvided) {
    const allAbove =
      tenth! > MARKERS.tenth &&
      twelfth! > MARKERS.twelfth &&
      highest! > MARKERS.highest
    if (allAbove) academicMultiplier += 0.5

    // Strictly dipping penalty: 10th > 12th > highest
    const strictlyDipping = tenth! > twelfth! && twelfth! > highest!
    if (strictlyDipping) academicMultiplier -= 0.2
  }

  worth *= academicMultiplier

  // ── Step 6: Final floor + currency conversion ─────────────────────────────
  const worthINR = Math.max(Math.round(worth), MIN_WORTH_INR)
  const worthUSD = Math.round(worthINR / USD_TO_INR)

  // ── Step 7: Archetype + tagline based on final INR worth ──────────────────
  let archetype: string
  let tagline: string

  if (worthINR >= 400_000_000) {
    archetype = 'THE FINAL BOSS'
    tagline   = "Maximum leverage. Unprecedented trajectory. You don't play the game, you own the board."
  } else if (worthINR >= 100_000_000) {
    archetype = 'NEW MONEY ARCHITECT'
    tagline   = 'Aggressive growth. Premium hardware. Your lifestyle requires a high-level security clearance.'
  } else if (worthINR >= 25_000_000) {
    archetype = 'THE GOLD STANDARD'
    tagline   = 'Defying economic physics. High aesthetic value, zero apologies. Pure main character energy.'
  } else if (worthINR >= 5_000_000) {
    archetype = 'THE RISING MOGUL'
    tagline   = 'The trajectory is lethal. Playing the long game and outperforming the market.'
  } else {
    archetype = 'THE UNBOTHERED ICON'
    tagline   = 'Untethered from societal expectations. Operating on pure vibes and an untraceable financial footprint.'
  }

  return {
    worthINR,
    worthUSD,
    formattedINR: formatINR(worthINR),
    formattedUSD: formatUSD(worthUSD),
    archetype,
    tagline,
  }
}

