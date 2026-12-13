import { useEffect, useState } from 'react'
import { useObject, useStore } from '../store'
import { t } from '../data/strings'
import { SPEEDS } from '../lib/machine'
import { click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'
import { speak, speechSupported, stopSpeaking } from '../lib/speech'

/**
 * Explore mode: play the object as a working machine and narrate it.
 *
 * The caption is driven by the same clock as the moving parts, so at quarter
 * speed the words and the movement stay together. Reading aloud is opt-in and
 * follows the beat, which is what makes this usable by a student who is
 * watching the parts rather than the text.
 */
export function RunPanel() {
  const object = useObject()
  const lang = useStore((s) => s.lang)
  const running = useStore((s) => s.running)
  const speed = useStore((s) => s.speed)
  const runStep = useStore((s) => s.runStep)
  const setRunning = useStore((s) => s.setRunning)
  const cycleSpeed = useStore((s) => s.cycleSpeed)

  const [narrate, setNarrate] = useState(false)
  const steps = object.cycle.steps
  const step = steps[runStep] ?? steps[0]

  // read each beat as it comes up, if the student asked for it
  useEffect(() => {
    if (!running || !narrate || !step) return
    speak(step.text[lang], lang)
  }, [running, narrate, step, lang])

  useEffect(() => {
    if (!running) {
      stopSpeaking()
      setNarrate(false)
    }
  }, [running])

  useEffect(() => () => stopSpeaking(), [])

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
      <div className="glass overflow-hidden rounded-3xl">
        <div className="flex items-center gap-2 px-4 pt-3.5">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
          </span>
          <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-amber">
            {t('howItWorks', lang)}
          </span>
          <span className="ml-auto text-[0.66rem] text-white/35">
            {runStep + 1}/{steps.length}
          </span>
        </div>

        {/* one pip per beat: progress through the cycle, and a way to skip */}
        <div className="mt-2.5 flex gap-1 px-4">
          {steps.map((_, i) => (
            <span
              key={i}
              className={`h-1 flex-1 rounded-full transition ${
                i === runStep ? 'bg-amber' : i < runStep ? 'bg-white/35' : 'bg-white/12'
              }`}
            />
          ))}
        </div>

        <p
          key={runStep}
          className="anim-fade min-h-[4.5rem] px-4 pt-3 text-[0.9rem] leading-relaxed text-white/85"
        >
          {step?.text[lang]}
        </p>

        <p className="px-4 text-[0.66rem] text-white/30">{t('tapToJump', lang)}</p>

        <div className="flex items-center gap-2 p-4 pt-3">
          <button
            onClick={() => {
              click()
              hapticTap()
              cycleSpeed()
            }}
            className="rounded-2xl bg-white/12 px-4 py-2.5 text-xs font-bold text-white/85 transition active:scale-95"
          >
            {speed === 1 ? '1×' : speed === 0.5 ? '½×' : '¼×'}
            <span className="ml-1.5 font-semibold text-white/40">
              {SPEEDS.indexOf(speed) === 0 ? t('speedLabel', lang) : t('slowMo', lang)}
            </span>
          </button>

          {speechSupported() && (
            <button
              onClick={() => {
                click()
                hapticTap()
                if (narrate) stopSpeaking()
                setNarrate(!narrate)
              }}
              aria-label={t('readAloud', lang)}
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-sm transition active:scale-95 ${
                narrate ? 'bg-cyan/25 text-cyan' : 'bg-white/12 text-white/85'
              }`}
            >
              {narrate ? '🔊' : '🔈'}
            </button>
          )}

          <button
            onClick={() => {
              click()
              hapticTap()
              setRunning(false)
            }}
            className="ml-auto rounded-2xl bg-white/90 px-4 py-2.5 text-xs font-bold text-navy transition active:scale-95"
          >
            ⏹ {t('stopRun', lang)}
          </button>
        </div>
      </div>
    </div>
  )
}
