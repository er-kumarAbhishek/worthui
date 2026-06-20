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
}

// ─── Calculated Result ────────────────────────────────────────────────────────

export interface WorthResult {
  worthINR: number
  worthUSD: number
  formattedINR: string
  formattedUSD: string
  archetype: string
  tagline: string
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
