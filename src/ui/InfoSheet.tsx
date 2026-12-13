import { useEffect, useState } from 'react'
import { useObject, useStore } from '../store'

import { t } from '../data/strings'
import { speak, speechSupported, stopSpeaking } from '../lib/speech'
import { click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'

type Tab = 'what' | 'why' | 'physics'
const TABS: Tab[] = ['what', 'why', 'physics']

/** Explore / Tear Apart: the card that explains the tapped part. */
export function InfoSheet() {
  const object = useObject()
  const lang = useStore((s) => s.lang)
  const mode = useStore((s) => s.mode)
  const exploded = useStore((s) => s.exploded)
  const selectedId = useStore((s) => s.selectedId)
  const select = useStore((s) => s.select)

  const [tab, setTab] = useState<Tab>('what')
  const [reading, setReading] = useState(false)

  const part = object.parts.find((p) => p.id === selectedId) ?? null
  // in Tear Apart, the interesting question is what breaks without the part
  const showMissing = mode === 'tear' && exploded

  useEffect(() => {
    setTab('what')
    stopSpeaking()
    setReading(false)
  }, [selectedId, lang])

  useEffect(() => () => stopSpeaking(), [])

  if (!part) return null

  const body = showMissing ? part.ifMissing[lang] : part[tab][lang]
  const heading = showMissing ? t('withoutIt', lang) : t(tab, lang)

  const onRead = () => {
    click()
    hapticTap()
    if (reading) {
      stopSpeaking()
      setReading(false)
      return
    }
    setReading(true)
    speak(`${part.name[lang]}. ${body}`, lang, () => setReading(false))
  }

  return (
    <div className="anim-sheet pointer-events-auto mx-auto w-full max-w-md px-4">
      <div className="glass overflow-hidden rounded-3xl">
        <div className="flex items-start gap-3 px-4 pt-4">
          <span
            className="mt-1 h-3 w-3 shrink-0 rounded-full ring-2 ring-white/20"
            style={{ background: part.color }}
          />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-bold">{part.name[lang]}</h3>
            {showMissing && (
              <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-amber">
                {heading}
              </span>
            )}
          </div>
          <button
            onClick={() => {
              click()
              stopSpeaking()
              select(null)
            }}
            aria-label={t('close', lang)}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-xs active:scale-95"
          >
            ✕
          </button>
        </div>

        {!showMissing && (
          <div className="mt-3 flex gap-1 px-4">
            {TABS.map((tb) => (
              <button
                key={tb}
                onClick={() => {
                  click()
                  stopSpeaking()
                  setReading(false)
                  setTab(tb)
                }}
                className={`flex-1 rounded-xl px-2 py-1.5 text-[0.72rem] font-semibold transition ${
                  tab === tb ? 'bg-white/90 text-navy' : 'bg-white/8 text-white/55'
                }`}
              >
                {t(tb, lang)}
              </button>
            ))}
          </div>
        )}

        <p key={`${tab}-${showMissing}`} className="anim-fade px-4 pt-3 text-[0.9rem] leading-relaxed text-white/85">
          {body}
        </p>

        <div className="flex items-center gap-2 p-4">
          {speechSupported() && (
            <button
              onClick={onRead}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition active:scale-95 ${
                reading ? 'bg-cyan/25 text-cyan' : 'bg-white/12 text-white/85'
              }`}
            >
              <span>{reading ? '⏹' : '🔊'}</span>
              {reading ? t('stopReading', lang) : t('readAloud', lang)}
            </button>
          )}
          <span className="ml-auto text-[0.66rem] text-white/30">
            {part.order}/{object.parts.length}
          </span>
        </div>
      </div>
    </div>
  )
}
