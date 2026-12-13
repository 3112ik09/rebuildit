import { create } from 'zustand'
import type { Lang } from './types'
import { DEFAULT_OBJECT_ID, objectById } from './data/objects'
import { resetMachine, SPEEDS, type Speed } from './lib/machine'

export type Screen = 'splash' | 'home' | 'lesson'
export type Mode = 'explore' | 'tear' | 'rebuild'

interface State {
  screen: Screen
  /** which object is open, e.g. 'ceiling_fan' */
  objectId: string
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

  /** Explore: is the object being played as a working machine? */
  running: boolean
  /** playback rate of the working cycle: 1, 0.5 or 0.25 */
  speed: Speed
  /** the object's own sound. Kept apart from the narration voice */
  sfxOn: boolean
  /** which beat of the working cycle is on screen */
  runStep: number
  /** the part that beat is about, highlighted while it runs */
  activeId: string | null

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
  openObject: (id: string) => void
  setMode: (m: Mode) => void
  toggleLang: () => void
  setTilt: (v: boolean) => void
  setModal: (m: State['modal']) => void

  select: (id: string | null) => void
  pick: (id: string | null) => void
  setDragging: (id: string | null) => void
  setExploded: (v: boolean) => void

  setRunning: (v: boolean) => void
  cycleSpeed: () => void
  toggleSfx: () => void
  /** go to a beat of the working cycle. Wraps round at both ends */
  goBeat: (step: number) => void
  stepBeat: (delta: 1 | -1) => void

  tryPlace: (id: string) => boolean
  reject: (id: string) => void
  setHint: (h: string | null) => void
  closeQuiz: (correct: boolean | null) => void
  resetLesson: () => void
}

export const useStore = create<State>((set, get) => ({
  screen: 'splash',
  objectId: DEFAULT_OBJECT_ID,
  mode: 'explore',
  lang: 'en',
  tiltEnabled: false,
  modal: 'none',

  selectedId: null,
  pickedId: null,
  dragging: null,
  exploded: false,

  running: false,
  speed: 1,
  sfxOn: true,
  runStep: 0,
  activeId: null,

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
      running: false,
      runStep: 0,
      activeId: null,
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

  setRunning: (running) => {
    // every run starts at the top of the cycle, so the narration reads in order
    if (running) resetMachine()
    const first = objectById(get().objectId).cycle.steps[0]
    set({
      running,
      runStep: 0,
      activeId: running ? (first?.part ?? null) : null,
      selectedId: null,
    })
  },

  /** step through 1x -> 1/2x -> 1/4x and back round */
  cycleSpeed: () =>
    set((s) => ({ speed: SPEEDS[(SPEEDS.indexOf(s.speed) + 1) % SPEEDS.length] })),

  goBeat: (i) =>
    set((s) => {
      const steps = objectById(s.objectId).cycle.steps
      const n = steps.length
      if (n === 0) return {}
      const k = ((i % n) + n) % n
      return { runStep: k, activeId: steps[k].part ?? null }
    }),

  stepBeat: (delta) => get().goBeat(get().runStep + delta),

  toggleSfx: () => set((s) => ({ sfxOn: !s.sfxOn })),

  /** returns true if `id` was the correct next part */
  tryPlace: (id) => {
    const { placed, objectId } = get()
    const order = objectById(objectId).parts.map((p) => p.id)
    if (placed.includes(id)) return false
    if (order[placed.length] !== id) return false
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
      completed: s.placed.length >= objectById(s.objectId).parts.length,
    })),

  openObject: (objectId) =>
    set({
      objectId,
      screen: 'lesson',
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
      running: false,
      speed: 1,
      runStep: 0,
      activeId: null,
    }),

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
      running: false,
      runStep: 0,
      activeId: null,
    }),
}))

/** the object currently open */
export const useObject = () => useStore((s) => objectById(s.objectId))

/** the part the student must place next, or null when the build is done */
export const useNextPart = () =>
  useStore((s) => objectById(s.objectId).parts[s.placed.length] ?? null)
