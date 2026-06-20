import type { StepOption } from '../types'

export interface GooglyDef {
  question: string
  options: StepOption[]
}

export const GOOGLY_DEFS: Record<string, GooglyDef> = {
  bonus: {
    question: 'A rich uncle dies and leaves you ₹10 Lakhs. Next move?',
    options: [
      { id: 'index',  label: 'Index/Mutual Funds (Boring but rich)', emoji: '📈' },
      { id: 'fd',     label: 'Fixed Deposit (Safe & sleeping)',      emoji: '🏦' },
      { id: 'gold',   label: 'Gold/Jewellery (Classic flex)',        emoji: '✨' },
      { id: 'crypto', label: 'Crypto Options (Living on edge)',      emoji: '🎢' },
      { id: 'debt',   label: 'Pay off Debt (Smartest move)',         emoji: '💸', description: 'Selecting this disables other options' },
    ],
  },
  housing: {
    question: "What's the current real estate trauma?",
    options: [
      { id: '3bhk',    label: '3 BHK/Penthouse (Royalty)',         emoji: '🏰' },
      { id: '1-2bhk',  label: '1-2 BHK (Standard)',                emoji: '🏠' },
      { id: 'parents', label: 'Living with Parents (Free food)',   emoji: '👨‍👩‍👧' },
      { id: 'pg',      label: 'Sharing PG (Character building)',   emoji: '🛏️' },
    ],
  },
  sip: {
    question: 'Do you actually know what a SIP is, or do you just nod?',
    options: [
      { id: 'yes', label: 'Yes (Fin-fluencer victim)',    emoji: '📊' },
      { id: 'no',  label: 'No (What is a mutual fund?)', emoji: '🤷' },
    ],
  },
  passport: {
    question: 'How many stamps on the passport?',
    options: [
      { id: '0',   label: '0 (Domestic champion)', emoji: '🇮🇳' },
      { id: '1-3', label: '1-3 (Bali/Dubai basic)', emoji: '🌴' },
      { id: '3+',  label: '3+ (Mr. Worldwide)',    emoji: '🌍' },
    ],
  },
  domestic: {
    question: 'How many states have you visited?',
    options: [
      { id: '0',   label: '0 (Homebody)', emoji: '🏠' },
      { id: '1-3', label: '1-3 (Casual traveler)', emoji: '🎒' },
      { id: '3+',  label: '3+ (Wanderlust)',    emoji: '🗺️' },
    ],
  },
  hotel: {
    question: 'Do you steal hotel toiletries?',
    options: [
      { id: 'yes', label: 'Yes (It is free estate)', emoji: '🧴' },
      { id: 'no',  label: 'No (I have standards)', emoji: '🧼' },
    ],
  },
  travel: {
    question: 'How do you escape your city?',
    options: [
      { id: 'flight', label: 'Flight (Lounge lurker)',           emoji: '✈️' },
      { id: 'train',  label: 'Train (IRCTC warrior)',            emoji: '🚂' },
      { id: 'car',    label: 'Car (Road trip aesthetic)',        emoji: '🚗' },
      { id: 'bus',    label: 'Bus (Sleeper coach survivor)',     emoji: '🚌' },
    ],
  },
  food: {
    question: "What's the Zomato/Swiggy relationship looking like?",
    options: [
      { id: 'everyday', label: 'Every day (Wallet crying)',       emoji: '🍔' },
      { id: 'weekends', label: 'Weekends only (Balanced)',        emoji: '🍱' },
      { id: 'home',     label: 'Home food only (Peak savings)',   emoji: '🍲' },
    ],
  },
  mental: {
    question: 'Current mental health strategy?',
    options: [
      { id: 'therapy', label: 'Paid Therapy (Rich & healing)',    emoji: '🛋️' },
      { id: 'friends', label: 'Trauma dumping on friends',        emoji: '🗣️' },
      { id: 'repress', label: "'It is what it is' (Repression)",  emoji: '😶' },
    ],
  },
  screen: {
    question: 'Average daily screen time?',
    options: [
      { id: '12+', label: '12+ hrs (iPad kid)',                  emoji: '📱' },
      { id: '6-10', label: '6-10 hrs (Average addict)',          emoji: '👀' },
      { id: '<4',   label: '<4 hrs (Liar or enlightened)',       emoji: '🧘' },
    ],
  },
  uno: {
    question: 'Can you survive a game of UNO without crying?',
    options: [
      { id: 'yes', label: 'Yes (Friendship destroyer)', emoji: '🂡' },
      { id: 'no',  label: 'No (Living under a rock)',   emoji: '😭' },
    ],
  },
  degree: {
    question: 'What kind of graduate are you?',
    options: [
      { id: 'doctor', label: 'Doctor (God complex & rich)', emoji: '👨‍⚕️' },
      { id: 'engineer', label: 'Engineer (Traumatized & coding)', emoji: '💻' },
      { id: 'normal', label: 'Normal (Chose peace)', emoji: '☮️' },
    ],
  },
};


