import { useState } from 'react'
import { useObject, useStore } from '../store'

import { t } from '../data/strings'
import { click, ding, bonk } from '../lib/sound'
import { hapticError, hapticTap } from '../lib/haptics'
import { speak, speechSupported, stopSpeaking } from '../lib/speech'

/** Shown the moment a part snaps home: the explanation, then one question. */
export function QuizCard() {
  const object = useObject()
  const lang = useStore((s) => s.lang)
  const quizFor = useStore((s) => s.quizFor)
  const closeQuiz = useStore((s) => s.closeQuiz)

  const [chosen, setChosen] = useState<number | null>(null)
  const [reading, setReading] = useState(false)

  const part = object.parts.find((p) => p.id === quizFor) ?? null
  if (!part) return null

  const { quiz } = part
  const options = quiz.options[lang]
  const answered = chosen !== null
  const correct = chosen === quiz.answer

  const choose = (i: number) => {
    if (answered) return
    setChosen(i)
    hapticTap()
    if (i === quiz.answer) ding()
    else {
      bonk()
      hapticError()
    }
  }

  const onRead = () => {
    click()
    if (reading) {
      stopSpeaking()
      setReading(false)
      return
    }
    setReading(true)
    speak(`${part.name[lang]}. ${part.what[lang]} ${part.physics[lang]}`, lang, () => setReading(false))
  }

  const onContinue = () => {
    click()
    stopSpeaking()
    setChosen(null)
    setReading(false)
    closeQuiz(correct)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-navy/55 backdrop-blur-[2px] anim-fade">
      <div className="anim-sheet max-h-[92dvh] w-full max-w-md overflow-y-auto px-4 pb-0">
        <div className="glass mb-3 overflow-hidden rounded-3xl safe-bottom">
          {/* what just went in */}
          <div className="border-b border-white/10 p-4">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-mint/20 text-[0.7rem] text-mint">
                ✓
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-mint">
                {t('placed', lang)}
              </span>
              <span className="ml-auto text-sm font-bold">{part.name[lang]}</span>
            </div>
            <p className="mt-2.5 text-[0.86rem] leading-relaxed text-white/85">{part.what[lang]}</p>
            <p className="mt-2 text-[0.8rem] leading-relaxed text-sky/85">{part.physics[lang]}</p>
            {speechSupported() && (
              <button
                onClick={onRead}
                className={`mt-3 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[0.7rem] font-bold transition active:scale-95 ${
                  reading ? 'bg-cyan/25 text-cyan' : 'bg-white/12 text-white/80'
                }`}
              >
                {reading ? '⏹' : '🔊'} {reading ? t('stopReading', lang) : t('readAloud', lang)}
              </button>
            )}
          </div>

          {/* the question */}
          <div className="p-4">
            <div className="mb-2 text-[0.66rem] font-bold uppercase tracking-widest text-white/35">
              {t('quickCheck', lang)}
            </div>
            <p className="mb-3 text-[0.92rem] font-semibold leading-snug">{quiz.q[lang]}</p>

            <div className="grid gap-2">
              {options.map((o, i) => {
                const isAnswer = i === quiz.answer
                const picked = chosen === i
                let cls = 'bg-white/8 text-white/85 active:bg-white/15'
                if (answered && isAnswer) cls = 'bg-mint/25 text-mint border-mint/40'
                else if (answered && picked) cls = 'bg-red-400/20 text-red-200 border-red-400/40'
                else if (answered) cls = 'bg-white/5 text-white/35'
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    disabled={answered}
                    className={`flex items-center gap-2.5 rounded-2xl border border-white/10 px-3.5 py-3 text-left text-[0.85rem] font-medium transition ${cls} ${
                      answered && picked && !isAnswer ? 'anim-shake' : ''
                    }`}
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10 text-[0.62rem] font-bold">
                      {'ABCD'[i]}
                    </span>
                    <span className="flex-1">{o}</span>
                    {answered && isAnswer && <span>✓</span>}
                    {answered && picked && !isAnswer && <span>✕</span>}
                  </button>
                )
              })}
            </div>

            {answered && (
              <div className="anim-fade mt-3 text-[0.78rem] font-semibold">
                {correct ? (
                  <span className="text-mint">🎉 {t('correct', lang)}</span>
                ) : (
                  <span className="text-amber">
                    {t('notQuite', lang)} {t('theAnswerIs', lang)} “{options[quiz.answer]}”.
                  </span>
                )}
              </div>
            )}

            <button
              onClick={onContinue}
              className={`mt-4 w-full rounded-2xl py-3 text-sm font-bold transition active:scale-[0.985] ${
                answered ? 'bg-white/92 text-navy' : 'bg-white/10 text-white/45'
              }`}
            >
              {t('continue', lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
