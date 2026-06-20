import type { WorthData, WorthResult } from '../types'

// ─── Constants ────────────────────────────────────────────────────────────────

const USD_TO_INR = 83.5

// ─── Formatting helpers ───────────────────────────────────────────────────────

function formatCustomINR(n: number, isNegative: boolean): string {
  const abs = Math.abs(n)
  const sign = isNegative ? '- ' : ''
  if (abs >= 1_000_000_000) {
    return `${sign}₹${(abs / 1_000_000_000).toFixed(1)} Billion`
  }
  if (abs >= 1_000_000) {
    return `${sign}₹${(abs / 1_000_000).toFixed(1)} Million`
  }
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`
}

function formatCustomUSD(n: number, isNegative: boolean): string {
  const abs = Math.abs(n)
  const sign = isNegative ? '- ' : ''
  if (abs >= 1_000_000_000) {
    return `${sign}$${(abs / 1_000_000_000).toFixed(1)} Billion`
  }
  if (abs >= 1_000_000) {
    return `${sign}$${(abs / 1_000_000).toFixed(1)} Million`
  }
  return `${sign}$${Math.round(abs).toLocaleString('en-US')}`
}

// ─── Main Engine ─────────────────────────────────────────────────────────────

export function calculateWorth(data: WorthData): WorthResult {

  // ── Step 1: Normalize income to INR ────────────────────────────────────────
  const incomeINR =
    data.incomeUnit === 'USD' ? data.income * USD_TO_INR : data.income

  // ── Step 2: The Base ───────────────────────────────────────────────────────
  const base = data.income > 0 
    ? (incomeINR * 5) 
    : (data.incomeUnit === 'USD' ? 3000 * USD_TO_INR : 300000)

  // ── Step 3: Multipliers ────────────────────────────────────────────────────
  
  // Status Multiplier
  let statusMult = 1.0
  switch (data.status) {
    case 'employed':     statusMult = 1.2; break
    case 'entrepreneur': statusMult = 1.5; break
    case 'student':      statusMult = 1.0; break
    case 'unemployed':   statusMult = 0.8; break
  }

  // Age Multiplier
  let ageMult = 1.0
  const effectiveAge = data.age === 0 ? 25 : data.age
  if (effectiveAge < 23) {
    ageMult = 1.4
  } else if (effectiveAge <= 30) {
    ageMult = 1.5
  } else if (effectiveAge <= 40) {
    ageMult = 1.0
  } else {
    ageMult = 0.75
  }

  // Real Estate
  const realEstateMap: Record<string, number> = {
    multiple: 1.8,
    land: 1.5,
    flat: 1.2,
    none: 0.8,
  }
  const realEstateMult = realEstateMap[data.realEstate] ?? 1.0

  // Education level
  const educationMap: Record<string, number> = {
    'high-school': 1.0,
    bachelors:     1.1,
    masters:       1.2,
    phd:           1.3,
  }
  const educationMult = educationMap[data.education] ?? 1.0

  // Phone
  const phoneMult = data.phone === 'iphone' ? 1.3 : 1.0

  // Transport
  const transportMap: Record<string, number> = {
    '4-wheeler': 1.5,
    '2-wheeler': 1.1,
    cab:         0.9,
    public:      0.7,
  }
  const transportMult = transportMap[data.transport] ?? 1.0

  // Exes dumped
  const exesMap: Record<string, number> = {
    '1-2': 1.25,
    '0':   0.8,
    '3+':  0.7,
  }
  const exesMult = exesMap[data.exes] ?? 0.8

  // Digital drugs
  const appMap: Record<string, number> = {
    'x-reddit':  1.1,
    'linkedin':  0.8,
    'instagram': 0.7,
    'crypto':    0.5,
  }
  let digitalDrugMult = 1.0
  for (const app of data.toxicTrait) {
    digitalDrugMult *= appMap[app] ?? 1.0
  }

  // Academic marks multiplier
  const { tenth, twelfth, highest } = data.academicMarks
  const MARKERS = { tenth: 75, twelfth: 70, highest: 65 }
  const hasDegree = data.education === 'bachelors' || data.education === 'masters' || data.education === 'phd'

  let academicMult = 1.0

  if (tenth !== null) {
    academicMult += tenth > MARKERS.tenth ? 0.1 : -0.1
  }
  if (twelfth !== null) {
    academicMult += twelfth > MARKERS.twelfth ? 0.1 : -0.1
  }
  if (hasDegree && highest !== null) {
    academicMult += highest > MARKERS.highest ? 0.1 : -0.1
  }

  if (hasDegree) {
    const allProvided = tenth !== null && twelfth !== null && highest !== null
    if (allProvided) {
      const allAbove =
        tenth! > MARKERS.tenth &&
        twelfth! > MARKERS.twelfth &&
        highest! > MARKERS.highest
      if (allAbove) academicMult += 0.5

      const strictlyDipping = tenth! > twelfth! && twelfth! > highest!
      if (strictlyDipping) academicMult -= 0.2
    }
  }

  // Googly Multiplier
  let googlyMult = 1.0
  switch (data.activeGoogly) {
    case 'bonus': {
      const wc = data.wildcard
      if (wc.includes('options')) {
        googlyMult = 0.5          
      } else if (wc.includes('debt')) {
        googlyMult = 1.5          
      } else if (wc.includes('index') && wc.includes('fd')) {
        googlyMult = 1.3          
      } else if (wc.includes('index')) {
        googlyMult = 1.2
      } else if (wc.includes('fd') || wc.includes('gold')) {
        googlyMult = 0.9
      }
      break
    }
    case 'housing': {
      const housingMap: Record<string, number> = { '3bhk': 1.3, '1-2bhk': 1.0, 'parents': 1.1, 'pg': 0.8 }
      googlyMult = housingMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'sip': {
      const sipMap: Record<string, number> = { 'yes': 1.1, 'no': 0.8 }
      googlyMult = sipMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'passport': {
      const passportMap: Record<string, number> = { '0': 0.9, '1-3': 1.1, '3+': 1.3 }
      googlyMult = passportMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'domestic': {
      const domesticMap: Record<string, number> = { '0': 0.9, '1-3': 1.0, '3+': 1.1 }
      googlyMult = domesticMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'hotel': {
      const hotelMap: Record<string, number> = { 'yes': 1.1, 'no': 0.95 }
      googlyMult = hotelMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'travel': {
      const travelMap: Record<string, number> = { 'flight': 1.2, 'train': 1.0, 'car': 1.0, 'bus': 0.8 }
      googlyMult = travelMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'food': {
      const foodMap: Record<string, number> = { 'everyday': 0.8, 'weekends': 1.0, 'home': 1.2 }
      googlyMult = foodMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'mental': {
      const mentalMap: Record<string, number> = { 'therapy': 1.1, 'friends': 0.9, 'repress': 0.8 }
      googlyMult = mentalMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'screen': {
      const screenMap: Record<string, number> = { '12+': 0.7, '6-10': 0.9, '<4': 1.1 }
      googlyMult = screenMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'uno': {
      const unoMap: Record<string, number> = { 'yes': 1.0, 'no': 0.9 }
      googlyMult = unoMap[data.googlyAnswer] ?? 1.0
      break
    }
    case 'degree': {
      const degreeMap: Record<string, number> = { 'doctor': 1.5, 'engineer': 1.2, 'normal': 1.0 }
      googlyMult = degreeMap[data.googlyAnswer] ?? 1.0
      break
    }
  }

  // ── Step 4: Calculate final worth ──────────────────────────────────────────
  
  const totalMultiplier = statusMult * ageMult * realEstateMult * educationMult * phoneMult * exesMult * digitalDrugMult * transportMult * academicMult * googlyMult
  
  const grossWorth = base * totalMultiplier
  const finalWorth = grossWorth - data.debt

  // ── Step 5: Formatting and Flags ───────────────────────────────────────────
  
  const isNegative = finalWorth < 0
  const isGareeb = finalWorth >= 0 && finalWorth < 600000

  const worthINR = Math.round(finalWorth)
  const worthUSD = Math.round(finalWorth / USD_TO_INR)

  const formattedINR = formatCustomINR(worthINR, isNegative)
  const formattedUSD = formatCustomUSD(worthUSD, isNegative)

  // ── Step 6: Archetype & Tagline ────────────────────────────────────────────
  
  let archetypeOptions: string[] = []
  
  if (isNegative) {
    // Tier 5 (Negative)
    archetypeOptions = ["OWNED BY THE BANK", "LITERALLY BANKRUPT", "A WALKING LIABILITY", "-999 AURA POINT FINANCES", "THE MATRIX GOT YOU"]
  } else if (worthINR >= 50_000_000) {
    // Tier 1 (> 5 Cr)
    archetypeOptions = ["THE FINAL BOSS", "GENERATIONAL WEALTH", "UNBEARABLY RICH", "TRUST FUND BABY ENERGy", "CEO OF CAPITALISM"]
  } else if (worthINR >= 10_000_000) {
    // Tier 2 (1 Cr to 5 Cr)
    archetypeOptions = ["TECH BRO SUPREME", "UPPER MIDDLE CLASS ELITIST", "LINKEDIN LUNATIC", "ASPIRING SUGAR DADDY/MOMMY", "DELUSIONAL FOUNDER"]
  } else if (worthINR >= 2_000_000) {
    // Tier 3 (20L to 1 Cr)
    archetypeOptions = ["SURVIVING CAPITALISM", "AVERAGE EMI ENTHUSIAST", "CORPORATE SLAVE", "WEEKEND MILLIONAIRE", "PAYCHECK TO PAYCHECK PRESTIGE"]
  } else {
    // Tier 4 (0 to 20L)
    archetypeOptions = ["FINANCIALLY COOKED", "ONE MINOR INCONVENIENCE AWAY FROM RUIN", "PROFESSIONAL BROKE PERSON", "LIVING ON VIBES & CREDIT", "ECONOMICALLY DEPRESSED"]
  }

  const archetype = archetypeOptions[Math.floor(Math.random() * archetypeOptions.length)]
  
  // Generate a tagline based on tier
  let tagline: string
  if (isNegative) {
    tagline = 'Untethered from societal expectations. Operating on pure vibes and an untraceable financial footprint.'
  } else if (worthINR >= 50_000_000) {
    tagline = "Maximum leverage. Unprecedented trajectory. You don't play the game, you own the board."
  } else if (worthINR >= 10_000_000) {
    tagline = 'Aggressive growth. Premium hardware. Your lifestyle requires a high-level security clearance.'
  } else if (worthINR >= 2_000_000) {
    tagline = 'Defying economic physics. High aesthetic value, zero apologies. Pure main character energy.'
  } else {
    tagline = 'The trajectory is lethal. Playing the long game and outperforming the market.'
  }

  return {
    worthINR,
    worthUSD,
    formattedINR,
    formattedUSD,
    archetype,
    tagline,
    isNegative,
    isGareeb
  }
}
