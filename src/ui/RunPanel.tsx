import { useEffect, useRef, useState } from 'react'
import { useObject, useStore } from '../store'
import { t } from '../data/strings'
import { click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'
import { speak, speechSupported, stopSpeaking } from '../lib/speech'

/**
 * Explore mode: play the object as a working machine and walk through it.
 *
 * The steps are turned by hand, by swipe or by the arrows. They used to
 * advance on a timer, which rushed anyone reading carefully and cut the
 * read-aloud voice off mid-sentence. The object keeps working underneath
 * while the student stays on a step for as long as they like.
 */
export function RunPanel() {
  const object = useObject()
  const lang = useStore((s) => s.lang)
  const running = useStore((s) => s.running)
  const speed = useStore((s) => s.speed)
  const sfxOn = useStore((s) => s.sfxOn)
  const runStep = useStore((s) => s.runStep)
  const setRunning = useStore((s) => s.setRunning)
  const cycleSpeed = useStore((s) => s.cycleSpeed)
  const toggleSfx = useStore((s) => s.toggleSfx)
  const stepBeat = useStore((s) => s.stepBeat)
  const goBeat = useStore((s) => s.goBeat)

  // the narration voice, which is a different thing from the object's sound
  const [voice, setVoice] = useState(false)
  // collapse the notes to a single strip to watch the object unobstructed.
  // The strip keeps the step counter, the pips and the arrows, so the student
  // can still walk through the cycle while looking at the thing itself.
  const [minimised, setMinimised] = useState(false)
  const steps = object.cycle.steps
  const step = steps[runStep] ?? steps[0]
  const last = runStep === steps.length - 1

  // read the step you are on, and re-read when you move. Because the steps no
  // longer move by themselves, a sentence is never cut off half way
  useEffect(() => {
    if (!running || !voice || !step) return
    speak(step.text[lang], lang)
    return () => stopSpeaking()
  }, [running, voice, step, lang])

  useEffect(() => {
    if (!running) {
      stopSpeaking()
      setVoice(false)
      setMinimised(false)
    }
  }, [running])

  useEffect(() => () => stopSpeaking(), [])

  const go = (d: 1 | -1) => {
    click()
    hapticTap()
    stepBeat(d)
  }

  // swipe the card to turn the step, which is what a thumb reaches for first
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current
    swipe.current = null
    if (!s) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    // ignore a mostly-vertical drag: that is a scroll, not a page turn
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return
    go(dx < 0 ? 1 : -1)
  }

  if (!running) {
    return (
      <div className="pointer-events-auto mx-auto w-full max-w-md px-4">
        <button
          onClick={() => {
            click()
            hapticTap()
            setRunning(true)
          }}
          className="w-full rounded-2xl bg-amber/20 py-3 text-sm font-bold text-amber ring-1 ring-amber/40 transition active:scale-[0.98]"
        >
          ▶︎ {t('seeItWorking', lang)}
        </button>
      </div>
    )
  }

  return (
    <div className="anim-sheet pointer-events-auto mx-auto w-full max-w-md px-4">
      <div
        className="glass overflow-hidden rounded-3xl"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="flex items-center gap-2 px-4 pt-3.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-amber" />
          <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-amber">
            {t('howItWorks', lang)}
          </span>
          <span className="ml-auto text-[0.66rem] text-white/35">
            {runStep + 1}/{steps.length}
          </span>

          {/* the object's own sound: a separate thing from the voice below */}
          <button
            onClick={() => {
              click()
              toggleSfx()
            }}
            aria-label={t('machineSound', lang)}
            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[0.7rem] transition active:scale-95 ${
              sfxOn ? 'bg-white/12 text-white/80' : 'bg-white/5 text-white/30'
            }`}
          >
            {sfxOn ? '🔔' : '🔕'}
          </button>

          {/* fold the notes away to watch the object, without stopping it */}
          <button
            onClick={() => {
              click()
              hapticTap()
              setMinimised(!minimised)
            }}
            aria-label={minimised ? t('expand', lang) : t('minimise', lang)}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-[0.6rem] text-white/80 transition active:scale-95"
          >
            {minimised ? '▲' : '▼'}
          </button>

          <button
            onClick={() => {
              click()
              setRunning(false)
            }}
            aria-label={t('close', lang)}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-xs active:scale-95"
          >
            ✕
          </button>
        </div>

        {/* one pip per step: where you are, and a way to jump straight there */}
        <div className="mt-2.5 flex gap-1 px-4">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                click()
                goBeat(i)
              }}
              aria-label={`${i + 1}`}
              className="group flex-1 py-1.5"
            >
              <span
                className={`block h-1 rounded-full transition ${
                  i === runStep ? 'bg-amber' : i < runStep ? 'bg-white/35' : 'bg-white/12'
                }`}
              />
            </button>
          ))}
        </div>

        {!minimised && (
          <>
            <p
              key={runStep}
              className="anim-fade min-h-[5rem] px-4 pt-1 text-[0.9rem] leading-relaxed text-white/85"
            >
              {step?.text[lang]}
            </p>

            <p className="px-4 pb-1 text-[0.66rem] text-white/30">{t('swipeHint', lang)}</p>
          </>
        )}

        <div className={`flex items-center gap-2 px-4 ${minimised ? 'pb-3 pt-1.5' : 'pb-4 pt-2.5'}`}>
          <button
            onClick={() => go(-1)}
            aria-label={t('back', lang)}
            disabled={runStep === 0}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/12 text-base text-white/85 transition active:scale-95 disabled:opacity-25"
          >
            ‹
          </button>

          <button
            onClick={() => {
              click()
              hapticTap()
              cycleSpeed()
            }}
            className="shrink-0 rounded-2xl bg-white/12 px-3 py-3 text-xs font-bold text-white/85 transition active:scale-95"
          >
            {speed === 1 ? '1×' : speed === 0.5 ? '½×' : '¼×'}
          </button>

          {/* folded away, the strip still says which step you are on */}
          {minimised && (
            <p className="min-w-0 flex-1 truncate text-[0.72rem] text-white/45">{step?.text[lang]}</p>
          )}

          {speechSupported() && !minimised && (
            <button
              onClick={() => {
                click()
                hapticTap()
                if (voice) stopSpeaking()
                setVoice(!voice)
              }}
              className={`min-w-0 flex-1 rounded-2xl px-3 py-3 text-xs font-bold transition active:scale-95 ${
                voice ? 'bg-cyan/25 text-cyan' : 'bg-white/12 text-white/85'
              }`}
            >
              <span className="truncate">
                {voice ? `⏹ ${t('stopReading', lang)}` : `🗣 ${t('readAloud', lang)}`}
              </span>
            </button>
          )}

          <button
            onClick={() => go(1)}
            aria-label={t('next', lang)}
            className={`grid h-11 shrink-0 place-items-center rounded-2xl text-base transition active:scale-95 ${
              last ? 'w-11 bg-white/12 text-white/85' : 'w-14 bg-white/90 text-navy'
            }`}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}
