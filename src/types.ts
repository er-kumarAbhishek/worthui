// ─── Academic Marks Sub-Object ────────────────────────────────────────────────

export interface AcademicMarks {
  tenth: number | null    // 0–100, null = not provided
  twelfth: number | null
  highest: number | null
}

// ─── Core Data Model ─────────────────────────────────────────────────────────

export interface WorthData {
  name: string
  age: number              // 0 = user skipped → default 25 in engine
  status: string
  income: number
  incomeUnit: 'INR' | 'USD'
  education: string
  academicMarks: AcademicMarks
  realEstate: string
  phone: string
  debt: number
  exes: string
  toxicTrait: string[]
  transport: string
  wildcard: string[]          // Googly A: 10 Lakhs bonus selections
  googlyAnswer: string        // Generic answer for all single-select googlies
  activeGoogly: 'bonus' | 'housing' | 'sip' | 'passport' | 'domestic' | 'hotel' | 'travel' | 'food' | 'mental' | 'screen' | 'uno' | 'degree' | ''
}

// ─── Calculated Result ────────────────────────────────────────────────────────

export interface WorthResult {
  worthINR: number
  worthUSD: number
  formattedINR: string
  formattedUSD: string
  archetype: string
  tagline: string
  isNegative: boolean
  isGareeb: boolean
}

// ─── Step Configuration System ────────────────────────────────────────────────

export type StepType =
  | 'text'
  | 'single-select'
  | 'number'
  | 'multi-select'
  | 'income'            // number input + INR/USD currency toggle
  | 'academic-marks'    // three optional numeric inputs (10th, 12th, degree)
  | 'age'               // range slider + large display for age
  | 'wildcard'          // conditional multi-select (debt-aware)

export interface StepOption {
  id: string
  label: string
  emoji: string
  description?: string
}

export interface StepConfig {
  id: keyof WorthData
  question: string
  subtitle?: string
  type: StepType
  options?: StepOption[]
  placeholder?: string
  prefix?: string
  maxSelect?: number
  /** If true, the Next button is always visible regardless of input */
  alwaysEnabled?: boolean
  /** If true, clicking an option instantly advances without a Next button */
  autoAdvance?: boolean
  presets?: Array<{ label: string; value: number }>
}


export interface StealthData {
  isLateNight: boolean
  isLowRam: boolean
  isSlowNetwork: boolean
}
