import { LessonCanvas } from '../three/LessonCanvas'
import { useStore } from '../store'
import { t } from '../data/strings'
import { TopBar } from './TopBar'
import { ModeSwitch } from './ModeSwitch'
import { HintChip } from './HintChip'
import { InfoSheet } from './InfoSheet'
import { QuizCard } from './QuizCard'
import { Completion } from './Completion'
import { click, whoosh } from '../lib/sound'
import { hapticTap } from '../lib/haptics'
import { useShake, useTilt } from '../lib/motion'

export default function Lesson() {
  const lang = useStore((s) => s.lang)
  const mode = useStore((s) => s.mode)
  const exploded = useStore((s) => s.exploded)
  const selectedId = useStore((s) => s.selectedId)
  const quizFor = useStore((s) => s.quizFor)
  const completed = useStore((s) => s.completed)
  const tiltEnabled = useStore((s) => s.tiltEnabled)
  const setExploded = useStore((s) => s.setExploded)
  const setMode = useStore((s) => s.setMode)

  useTilt(tiltEnabled)
  // shake the phone to blow the fan apart, but only where that is the mode
  useShake(mode === 'tear' && !exploded, () => {
    whoosh(1.1)
    hapticTap()
    setExploded(true)
  })

  const showSheet = (mode === 'explore' || mode === 'tear') && selectedId && !quizFor
  const showActions = mode === 'tear' && !selectedId && !quizFor

  return (
    <div className="fixed inset-0 overflow-hidden">
      <LessonCanvas />
      <TopBar />

      {/* hint sits just under the top bar, out of the thumb zone */}
      <div className="pointer-events-none absolute inset-x-0 top-14 z-10 safe-top">
        {!completed && <HintChip />}
      </div>

      {/* everything interactive lives in the bottom third */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2.5 pb-2">
        {completed ? (
          <Completion />
        ) : (
          <>
            {showSheet && <InfoSheet />}

            {showActions && (
              <div className="pointer-events-auto mx-auto flex w-full max-w-md gap-2 px-4">
                <button
                  onClick={() => {
                    click()
                    hapticTap()
                    if (!exploded) whoosh(1.1)
                    setExploded(!exploded)
                  }}
                  className="flex-1 rounded-2xl bg-white/92 py-3 text-sm font-bold text-navy active:scale-[0.98] transition"
                >
                  {exploded ? `🧩 ${t('assembleBtn', lang)}` : `💥 ${t('explodeBtn', lang)}`}
                </button>
                {exploded && (
                  <button
                    onClick={() => {
                      click()
                      hapticTap()
                      setMode('rebuild')
                    }}
                    className="anim-fade flex-1 rounded-2xl bg-cyan/20 py-3 text-sm font-bold text-cyan ring-1 ring-cyan/40 active:scale-[0.98] transition"
                  >
                    {t('startRebuilding', lang)} →
                  </button>
                )}
              </div>
            )}

            <div className="pointer-events-auto px-4 safe-bottom">
              <ModeSwitch />
            </div>
          </>
        )}
      </div>

      {quizFor && <QuizCard />}
    </div>
  )
}
