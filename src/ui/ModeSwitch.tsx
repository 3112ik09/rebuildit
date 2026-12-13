import { useStore, type Mode } from '../store'
import { t, type StringKey } from '../data/strings'
import { click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'
import { stopSpeaking } from '../lib/speech'

const MODES: { id: Mode; key: StringKey; icon: string }[] = [
  { id: 'explore', key: 'explore', icon: '🔍' },
  { id: 'tear', key: 'tearApart', icon: '💥' },
  { id: 'rebuild', key: 'rebuild', icon: '🔧' },
]

export function ModeSwitch() {
  const lang = useStore((s) => s.lang)
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)

  return (
    <div className="glass mx-auto flex max-w-[22rem] gap-1 rounded-2xl p-1">
      {MODES.map((m) => {
        const on = mode === m.id
        return (
          <button
            key={m.id}
            onClick={() => {
              click()
              hapticTap()
              stopSpeaking()
              setMode(m.id)
            }}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-semibold transition ${
              on ? 'bg-white/90 text-navy shadow-lg' : 'text-white/60 active:bg-white/10'
            }`}
          >
            <span className="text-sm">{m.icon}</span>
            <span className="truncate">{t(m.key, lang)}</span>
          </button>
        )
      })}
    </div>
  )
}
