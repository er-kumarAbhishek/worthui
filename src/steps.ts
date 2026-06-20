import type { StepConfig } from './types'

export const STEPS: StepConfig[] = [

  // ── 1. Name ─────────────────────────────────────────────────────────────────
  {
    id: 'name',
    question: "What's your name?",
    subtitle: 'Personalizes your Worth Receipt. Totally optional.',
    type: 'text',
    placeholder: 'e.g. GUEST-#47382',
    alwaysEnabled: true,
  },

  // ── 2. Age ──────────────────────────────────────────────────────────────────
  {
    id: 'age',
    question: 'How old are you?',
    type: 'age',
    alwaysEnabled: true,
  },

  // ── 3. Education (auto-advance) ────────────────────────────────────────────
  {
    id: 'education',
    question: 'Academic trauma level ?',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: 'high-school', label: 'High School', emoji: '🏫', description: 'Foundation laid, story just begun' },
      { id: 'bachelors', label: "Bachelor's", emoji: '📜', description: 'The classic degree hustle' },
      { id: 'masters', label: "Master's", emoji: '🧠', description: 'Deep expertise, big brain energy' },
      { id: 'phd', label: 'PhD / Big Brain', emoji: '🔬', description: 'The academic summit' },
    ],
  },

  // ── 4. Status (auto-advance) ───────────────────────────────────────────────
  {
    id: 'status',
    question: 'How are you surviving capitalism?',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: 'employed', label: 'Employed', emoji: '💼', description: 'Climbing the ladder, one rung at a time' },
      { id: 'entrepreneur', label: 'Entrepreneur / Digital Creator / Business', emoji: '🚀', description: 'Writing your own rules, carving your own path' },
      { id: 'student', label: 'Student', emoji: '🎓', description: 'Building the foundations of something great' },
      { id: 'unemployed', label: 'Unemployed', emoji: '🔍', description: 'Between chapters — the best ones are ahead' },
    ],
  },

  // ── 5. Academic Marks (no marker hints shown) ──────────────────────────────
  {
    id: 'academicMarks',
    question: 'Did you really study ? Show me',
    type: 'academic-marks',
    alwaysEnabled: true,
  },

  // ── 6. Income ──────────────────────────────────────────────────────────────
  {
    id: 'income',
    question: 'How much do you make annually ?',
    type: 'income',
    alwaysEnabled: true,
  },

  // ── 7. Real Estate (auto-advance) ─────────────────────────────────────────
  {
    id: 'realEstate',
    question: 'Property flex time.',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: 'multiple', label: '1+ Land and Flat + many more', emoji: '🏰', description: 'Monopoly board in real life' },
      { id: 'land', label: '1+ Land', emoji: '🌍', description: 'Old money energy' },
      { id: 'flat', label: '1+ Flat', emoji: '🏢', description: 'Concrete ROI right there' },
      { id: 'none', label: 'gareeb hun (no properties)', emoji: '🥲', description: 'Building wealth a different way' },
    ],
  },

  // ── 9. Debt ────────────────────────────────────────────────────────────────
  {
    id: 'debt',
    question: 'How much of your soul belongs to the bank?',
    type: 'number',
    alwaysEnabled: true,
  },

  // ── 10. Exes (auto-advance) ────────────────────────────────────────────────
  {
    id: 'exes',
    question: 'Broken heart counter',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: '0', label: '0 (Walking Green Flag)', emoji: '😇' },
      { id: '1-2', label: '1-2 (Barely Stable)', emoji: '😏' },
      { id: '3+', label: '3+ (Drama Magnet)', emoji: '💀' },
    ],
  },

  // ── 11. Digital Drug (multi-select, Next button) ────────────────────────────
  {
    id: 'toxicTrait',
    question: 'Where do you rot your brain the most?',
    subtitle: 'Pick up to 2.',
    type: 'multi-select',
    maxSelect: 2,
    options: [
      { id: 'instagram', label: 'Instagram & YouTube (Aesthetic Brainrot)', emoji: '📸' },
      { id: 'linkedin', label: 'LinkedIn (Corporate Cringe Hustler)', emoji: '🏆' },
      { id: 'x-reddit', label: 'X/Reddit (Professional Arguer)', emoji: '🌀' },
      { id: 'crypto', label: 'Crypto & Dream11 (Risk Taker)', emoji: '📉' },
    ],
  },

  // ── 12. Transport (auto-advance) ────────────────────────────────────────────
  {
    id: 'transport',
    question: 'How do you navigate the traffic?',
    type: 'single-select',
    autoAdvance: true,
    options: [
      { id: '4-wheeler', label: "4-Wheeler", emoji: '🚗' },
      { id: '2-wheeler', label: '2-Wheeler (Traffic Weaver)', emoji: '🏍️' },
      { id: 'cab', label: 'Uber / Ola (Burning Cash Daily)', emoji: '🚕' },
      { id: 'public', label: 'Metro / Bus (Humble Chad)', emoji: '🚇' },
    ],
  },

  // ── 13. Googly / Wildcard (randomized at mount — see StepCard for runtime rendering) ─
  {
    id: 'wildcard',
    question: '',   // overridden at runtime by activeGoogly
    type: 'wildcard',
    alwaysEnabled: true,
  },
]
