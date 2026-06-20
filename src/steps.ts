import type { StepConfig } from './types'

export const STEPS: StepConfig[] = [

  // ── 1. Name ─────────────────────────────────────────────────────────────────
  {
    id: 'name',
    question: "What's your name?",
    subtitle: 'Personalizes your Worth Receipt. Totally optional.',
    type: 'text',
    placeholder: 'e.g. Abhishek...',
    alwaysEnabled: true,
  },

  // ── 2. Age ──────────────────────────────────────────────────────────────────
  {
    id: 'age',
    question: 'How old are you?',
    subtitle: "Skip it and we'll assume you're 25. No judgment.",
    type: 'age',
    alwaysEnabled: true,
  },

  // ── 3. Education (auto-advance) ────────────────────────────────────────────
  {
    id: 'education',
    question: "What's your highest education?",
    subtitle: 'Tap to select — we move automatically.',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: 'high-school', label: 'High School',  emoji: '🏫', description: 'Foundation laid, story just begun' },
      { id: 'bachelors',   label: "Bachelor's",    emoji: '📜', description: 'The classic degree hustle' },
      { id: 'masters',     label: "Master's",      emoji: '🧠', description: 'Deep expertise, big brain energy' },
      { id: 'phd',         label: 'PhD',           emoji: '🔬', description: 'The academic summit' },
    ],
  },

  // ── 4. Status (auto-advance) ───────────────────────────────────────────────
  {
    id: 'status',
    question: 'What is your current status?',
    subtitle: 'Tap to select — we move automatically.',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: 'employed',     label: 'Employed',                           emoji: '💼', description: 'Climbing the ladder, one rung at a time' },
      { id: 'entrepreneur', label: 'Entrepreneur / Creator / Business',  emoji: '🚀', description: 'Writing your own rules, carving your own path' },
      { id: 'student',      label: 'Student',                            emoji: '🎓', description: 'Building the foundations of something great' },
      { id: 'unemployed',   label: 'Unemployed',                         emoji: '🔍', description: 'Between chapters — the best ones are ahead' },
    ],
  },

  // ── 5. Academic Marks (no marker hints shown) ──────────────────────────────
  {
    id: 'academicMarks',
    question: 'How did you score in school?',
    subtitle: 'All fields optional. Leave blank if not applicable.',
    type: 'academic-marks',
    alwaysEnabled: true,
  },

  // ── 6. Income ──────────────────────────────────────────────────────────────
  {
    id: 'income',
    question: 'What is your annual income?',
    subtitle: "Approximate is totally fine. We don't judge — we calculate.",
    type: 'income',
    alwaysEnabled: true,
  },

  // ── 7. Real Estate (auto-advance) ─────────────────────────────────────────
  {
    id: 'realEstate',
    question: 'Do you own any property?',
    subtitle: 'Tap to select — we move automatically.',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: 'land', label: '1+ Land Plot',    emoji: '🌍', description: 'Old money energy' },
      { id: 'flat', label: '1+ Flat / House', emoji: '🏠', description: 'Concrete ROI right there' },
      { id: 'none', label: 'No Property',     emoji: '🏗️', description: 'Building wealth a different way' },
    ],
  },

  // ── 8. Phone (auto-advance) ────────────────────────────────────────────────
  {
    id: 'phone',
    question: 'What phone do you rock?',
    subtitle: 'Tap to select — we move automatically.',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: 'iphone',  label: 'iPhone',  emoji: '🍎', description: 'Walled garden, silky smooth' },
      { id: 'android', label: 'Android', emoji: '🤖', description: 'Freedom enjoyer, infinite widgets' },
    ],
  },

  // ── 9. Debt ────────────────────────────────────────────────────────────────
  {
    id: 'debt',
    question: 'What is your total loan amount?',
    subtitle: 'Education, home, car — add it all up. No shame here.',
    type: 'number',
    placeholder: '0',
    prefix: '₹',
    alwaysEnabled: true,
    presets: [
      { label: '₹0',    value: 0 },
      { label: '₹1L',   value: 100_000 },
      { label: '₹5L',   value: 500_000 },
      { label: '₹10L',  value: 1_000_000 },
      { label: '₹25L',  value: 2_500_000 },
      { label: '₹50L+', value: 5_000_000 },
    ],
  },

  // ── 10. Exes (auto-advance) ────────────────────────────────────────────────
  {
    id: 'exes',
    question: 'How many people did you dump?',
    subtitle: 'Tap to select — we move automatically.',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: '0',   label: 'Zero',      emoji: '😇', description: 'Pure of heart, gentle of soul' },
      { id: '1-2', label: '1 – 2',     emoji: '😏', description: 'Selective but decisive' },
      { id: '3+',  label: '3 or more', emoji: '💀', description: 'Serial heartbreaker, certified menace' },
    ],
  },

  // ── 11. Digital Drug (multi-select, Next button) ────────────────────────────
  {
    id: 'toxicTrait',
    question: 'Where do you waste the most time online?',
    subtitle: 'Pick up to 2.',
    type: 'multi-select',
    maxSelect: 2,
    options: [
      { id: 'instagram', label: 'Instagram & YouTube', emoji: '📸', description: 'Reels, reels, and more reels' },
      { id: 'linkedin',  label: 'LinkedIn',            emoji: '🏆', description: 'Humble-brag HQ' },
      { id: 'x-reddit',  label: 'X / Reddit',          emoji: '🌀', description: 'Doomscrolling champion' },
      { id: 'crypto',    label: 'Crypto & Dream11',    emoji: '📉', description: 'Charts & fantasy at 3 am' },
    ],
  },

  // ── 12. Transport (auto-advance → triggers calculation) ────────────────────
  {
    id: 'transport',
    question: 'How do you get around?',
    subtitle: 'Last question — tap to reveal your Worth.',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: '4-wheeler', label: '4-Wheeler',        emoji: '🚗', description: 'Air-conditioned comfort' },
      { id: '2-wheeler', label: '2-Wheeler',        emoji: '🏍️', description: 'Lane-splitting legend' },
      { id: 'cab',       label: 'Cab / Uber',       emoji: '🚕', description: 'Outsourced logistics' },
      { id: 'public',    label: 'Public Transport', emoji: '🚇', description: 'Sustainable and stoic' },
    ],
  },
]
