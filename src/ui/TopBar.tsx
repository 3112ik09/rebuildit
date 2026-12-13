import { useStore } from '../store'
import { CEILING_FAN, TOTAL_PARTS } from '../data/fan'
import { t } from '../data/strings'
import { click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'
import { stopSpeaking } from '../lib/speech'
import { orientationSupported, requestMotionPermission } from '../lib/motion'

export function LangToggle() {
  const lang = useStore((s) => s.lang)
  const toggleLang = useStore((s) => s.toggleLang)
  return (
    <button
      onClick={() => {
        click()
        hapticTap()
        stopSpeaking()
        toggleLang()
      }}
      aria-label="Switch language"
      className="glass flex items-center overflow-hidden rounded-full text-[0.72rem] font-bold"
    >
      <span className={`px-2.5 py-1.5 transition ${lang === 'en' ? 'bg-white/90 text-navy' : 'text-white/55'}`}>
        EN
      </span>
      <span className={`px-2.5 py-1.5 transition ${lang === 'hi' ? 'bg-white/90 text-navy' : 'text-white/55'}`}>
        हिं
      </span>
    </button>
  )
}

export function TopBar() {
  const lang = useStore((s) => s.lang)
  const placed = useStore((s) => s.placed)
  const mode = useStore((s) => s.mode)
  const tiltEnabled = useStore((s) => s.tiltEnabled)
  const setTilt = useStore((s) => s.setTilt)
  const setScreen = useStore((s) => s.setScreen)

  const onTilt = async () => {
    click()
    if (tiltEnabled) {
      setTilt(false)
      return
    }
    const ok = await requestMotionPermission()
    setTilt(ok)
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 safe-top">
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2 px-4 py-2">
        <button
          onClick={() => {
            click()
            stopSpeaking()
            setScreen('home')
          }}
          aria-label="Back"
          className="glass grid h-9 w-9 shrink-0 place-items-center rounded-full text-base active:scale-95 transition"
        >
          ‹
        </button>

        <div className="min-w-0 flex-1 text-center">
          <div className="truncate text-sm font-bold">{CEILING_FAN.name[lang]}</div>
        </div>

        {orientationSupported() && (
          <button
            onClick={onTilt}
            aria-label={t('tiltOn', lang)}
            className={`glass grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm active:scale-95 transition ${
              tiltEnabled ? 'bg-cyan/25! border-cyan/40!' : ''
            }`}
          >
            🧭
          </button>
        )}
        <LangToggle />
        <ProgressRing value={placed.length} total={TOTAL_PARTS} active={mode === 'rebuild'} />
      </div>
    </div>
  )
}

function ProgressRing({ value, total, active }: { value: number; total: number; active: boolean }) {
  const r = 14
  const c = 2 * Math.PI * r
  const pct = total ? value / total : 0
  return (
    <div className="relative grid h-9 w-9 shrink-0 place-items-center">
      <svg viewBox="0 0 36 36" className="absolute h-9 w-9 -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="3" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke={pct >= 1 ? '#5ee6b0' : active ? '#00e5ff' : '#7cc4ff'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset 0.5s cubic-bezier(0.2,0.9,0.25,1.05)' }}
        />
      </svg>
      <span className="relative text-[0.62rem] font-bold tabular-nums">
        {value}/{total}
      </span>
    </div>
  )
}
