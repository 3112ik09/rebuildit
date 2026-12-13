import { useStore } from '../store'
import { CEILING_FAN, TOTAL_PARTS } from '../data/fan'
import { t } from '../data/strings'
import { click } from '../lib/sound'
import { stopSpeaking } from '../lib/speech'

export function Completion() {
  const lang = useStore((s) => s.lang)
  const score = useStore((s) => s.score)
  const resetLesson = useStore((s) => s.resetLesson)
  const setScreen = useStore((s) => s.setScreen)
  const setMode = useStore((s) => s.setMode)

  const again = () => {
    click()
    stopSpeaking()
    resetLesson()
    setMode('rebuild')
  }

  return (
    <div className="pointer-events-auto mx-auto w-full max-w-md px-4 safe-bottom">
      <div className="anim-pop glass overflow-hidden rounded-3xl p-4 text-center">
        <div className="text-2xl">⚡</div>
        <h2 className="mt-1 text-lg font-extrabold">{t('rebuilt', lang)}</h2>

        <div className="mt-2 inline-flex items-baseline gap-1.5 rounded-2xl bg-white/10 px-4 py-1.5">
          <span className="text-[0.7rem] text-white/55">{t('youScored', lang)}</span>
          <span className="text-lg font-extrabold tabular-nums text-mint">
            {score}/{TOTAL_PARTS}
          </span>
        </div>

        <div className="mt-3 text-left">
          <div className="mb-2 text-[0.64rem] font-bold uppercase tracking-widest text-white/35">
            {t('youLearned', lang)}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CEILING_FAN.concepts[lang].map((c) => (
              <span
                key={c}
                className="rounded-full bg-sky/15 px-2 py-0.5 text-[0.66rem] font-semibold text-sky"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={again}
            className="flex-1 rounded-2xl bg-white/92 py-3 text-sm font-bold text-navy active:scale-[0.98] transition"
          >
            {t('replay', lang)}
          </button>
          <button
            onClick={() => {
              click()
              stopSpeaking()
              resetLesson()
              setScreen('home')
            }}
            className="flex-1 rounded-2xl bg-white/12 py-3 text-sm font-bold active:scale-[0.98] transition"
          >
            {t('home', lang)}
          </button>
        </div>
      </div>
    </div>
  )
}
