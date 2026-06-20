import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import posthog from 'posthog-js'
import './index.css'
import App from './App.tsx'

// ── PostHog ────────────────────────────────────────────────────────────────────
posthog.init('phc_mWTBArL8W7MuWAVNY3ofpVFi3yo9NTRovuFJA9Z2KgS2', {
  api_host: 'https://us.i.posthog.com',
  defaults: '2026-05-30',
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)
