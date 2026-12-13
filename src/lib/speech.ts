import type { Lang } from '../types'

const LOCALE: Record<Lang, string> = { en: 'en-IN', hi: 'hi-IN' }

export const speechSupported = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window

function pickVoice(lang: Lang): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null
  const want = LOCALE[lang].toLowerCase()
  const base = lang === 'hi' ? 'hi' : 'en'
  return (
    voices.find((v) => v.lang.toLowerCase() === want) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(base)) ??
    null
  )
}

export function speak(text: string, lang: Lang, onEnd?: () => void) {
  if (!speechSupported()) {
    onEnd?.()
    return
  }
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = LOCALE[lang]
  const v = pickVoice(lang)
  if (v) u.voice = v
  u.rate = lang === 'hi' ? 0.92 : 1
  u.pitch = 1.05
  u.onend = () => onEnd?.()
  u.onerror = () => onEnd?.()
  window.speechSynthesis.speak(u)
}

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel()
}

// Chrome populates voices asynchronously; nudge it early.
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices()
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices()
}
