import { create } from 'zustand'
import type { Lang } from './types'
import { CEILING_FAN, PART_ORDER, TOTAL_PARTS } from './data/fan'

export type Screen = 'splash' | 'home' | 'lesson'
export type Mode = 'explore' | 'tear' | 'rebuild'

interface State {
  screen: Screen
  mode: Mode
  lang: Lang
  tiltEnabled: boolean
  modal: 'none' | 'camera'

  /** Explore / Tear: which part's info sheet is open */
  selectedId: string | null
  /** Rebuild: which tray part the student has picked up by tapping */
  pickedId: string | null
  /** Rebuild: part currently under the finger, so orbit can be disabled */
  dragging: string | null
  /** Tear: are the parts flown out? */
  exploded: boolean

  placed: string[]
  score: number
  /** part whose quiz is currently open */
  quizFor: string | null
  /** transient hint line under the top bar */
  hint: string | null
  /** bumped to retrigger a shake animation on a part */
  rejected: { id: string; n: number } | null
  completed: boolean

  setScreen: (s: Screen) => void
  setMode: (m: Mode) => void
  toggleLang: () => void
  setTilt: (v: boolean) => void
  setModal: (m: State['modal']) => void

  select: (id: string | null) => void
  pick: (id: string | null) => void
  setDragging: (id: string | null) => void
  setExploded: (v: boolean) => void

  tryPlace: (id: string) => boolean
  reject: (id: string) => void
  setHint: (h: string | null) => void
  closeQuiz: (correct: boolean | null) => void
  resetLesson: () => void
}

const nextIdOf = (placed: string[]) => PART_ORDER[placed.length] ?? null

export const useStore = create<State>((set, get) => ({
  screen: 'splash',
  mode: 'explore',
  lang: 'en',
  tiltEnabled: false,
  modal: 'none',

  selectedId: null,
  pickedId: null,
  dragging: null,
  exploded: false,

  placed: [],
  score: 0,
  quizFor: null,
  hint: null,
  rejected: null,
  completed: false,

  setScreen: (screen) => set({ screen }),
  setMode: (mode) =>
    set((s) => ({
      mode,
      selectedId: null,
      pickedId: null,
      hint: null,
      // entering tear apart starts assembled so the explode reads as an action
      exploded: mode === 'tear' ? s.exploded : false,
    })),
  toggleLang: () => set((s) => ({ lang: s.lang === 'en' ? 'hi' : 'en' })),
  setTilt: (tiltEnabled) => set({ tiltEnabled }),
  setModal: (modal) => set({ modal }),

  select: (selectedId) => set({ selectedId }),
  pick: (pickedId) => set({ pickedId }),
  setDragging: (dragging) => set({ dragging }),
  setExploded: (exploded) => set({ exploded, selectedId: null }),

  /** returns true if `id` was the correct next part */
  tryPlace: (id) => {
    const { placed } = get()
    if (placed.includes(id)) return false
    if (nextIdOf(placed) !== id) return false
    const now = [...placed, id]
    set({
      placed: now,
      pickedId: null,
      quizFor: id,
      hint: null,
      selectedId: null,
    })
    return true
  },

  reject: (id) =>
    set((s) => ({ rejected: { id, n: (s.rejected?.n ?? 0) + 1 } })),

  setHint: (hint) => set({ hint }),

  closeQuiz: (correct) =>
    set((s) => ({
      quizFor: null,
      score: correct ? s.score + 1 : s.score,
      completed: s.placed.length >= TOTAL_PARTS,
    })),

  resetLesson: () =>
    set({
      mode: 'explore',
      placed: [],
      score: 0,
      quizFor: null,
      hint: null,
      selectedId: null,
      pickedId: null,
      dragging: null,
      exploded: false,
      completed: false,
      rejected: null,
    }),
}))

/** the part the student must place next, or null when done */
export const useNextPart = () =>
  useStore((s) => {
    const id = PART_ORDER[s.placed.length]
    return id ? CEILING_FAN.parts.find((p) => p.id === id)! : null
  })
