import { useStore } from '../store'
import { t } from '../data/strings'
import { CEILING_FAN, TOTAL_PARTS } from '../data/fan'
import { unlockAudio, click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'
import { LangToggle } from './TopBar'

const LOCKED = [
  { en: 'Torch', hi: 'टॉर्च', icon: '🔋', parts: 5 },
  { en: 'Electric bell', hi: 'बिजली की घंटी', icon: '🔔', parts: 4 },
  { en: 'DC motor', hi: 'डीसी मोटर', icon: '⚙️', parts: 6 },
]

export function Home() {
  const lang = useStore((s) => s.lang)
  const setScreen = useStore((s) => s.setScreen)
  const resetLesson = useStore((s) => s.resetLesson)
  const setModal = useStore((s) => s.setModal)

  const open = () => {
    unlockAudio() // first user gesture: unlock Web Audio for the whole session
    click()
    hapticTap()
    resetLesson()
    setScreen('lesson')
  }

  return (
    <div
      className="fixed inset-0 overflow-y-auto"
      style={{ background: 'radial-gradient(circle at 50% 0%, #1b2350 0%, #0b1026 60%)' }}
    >
      <div className="mx-auto flex min-h-full max-w-md flex-col px-5 safe-top safe-bottom">
        <header className="flex items-center justify-between py-4">
          <div className="text-xl font-extrabold tracking-tight">
            Rebuild<span className="text-sky">It</span>
          </div>
          <LangToggle />
        </header>

        <p className="mb-5 text-sm leading-relaxed text-white/55">{t('tagline', lang)}</p>

        <button
          onClick={() => {
            unlockAudio()
            click()
            setModal('camera')
          }}
          className="glass anim-fade mb-6 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left active:scale-[0.98] transition"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky/15 text-lg">📷</span>
          <span className="flex-1">
            <span className="block text-sm font-semibold">{t('scanObject', lang)}</span>
            <span className="block text-xs text-white/45">{t('comingSoon', lang)}</span>
          </span>
          <span className="text-white/30">›</span>
        </button>

        <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/35">
          {t('pickObject', lang)}
        </h2>

        <button
          onClick={open}
          className="anim-pop relative mb-3 w-full overflow-hidden rounded-3xl border border-sky/25 p-5 text-left transition active:scale-[0.985]"
          style={{ background: 'linear-gradient(140deg, rgba(124,196,255,0.22), rgba(27,35,80,0.55))' }}
        >
          <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-sky/20 blur-3xl" />
          <div className="relative flex items-center gap-4">
            <FanIcon />
            <div className="flex-1">
              <div className="text-lg font-bold">{CEILING_FAN.name[lang]}</div>
              <div className="mt-0.5 truncate text-xs text-white/55">
                {TOTAL_PARTS} {t('parts', lang)} · {CEILING_FAN.concepts[lang][0]}
              </div>
            </div>
            <span className="rounded-full bg-mint/20 px-3 py-1 text-[0.68rem] font-semibold text-mint">
              {t('liveNow', lang)}
            </span>
          </div>
          <div className="relative mt-4 w-full rounded-xl bg-white/90 py-2.5 text-center text-sm font-bold text-navy">
            {t('start', lang)}
          </div>
        </button>

        <div className="grid grid-cols-3 gap-2.5">
          {LOCKED.map((o) => (
            <div
              key={o.en}
              className="glass flex flex-col items-center gap-1.5 rounded-2xl px-2 py-4 opacity-45"
            >
              <span className="text-2xl grayscale">{o.icon}</span>
              <span className="text-center text-[0.7rem] font-semibold leading-tight">{o[lang]}</span>
              <span className="text-[0.6rem] text-white/40">🔒 {t('comingSoon', lang)}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-8 text-center text-[0.68rem] leading-relaxed text-white/25">
          Hands-on science learning
          <br />
          Everything in this demo runs on the phone, with no internet needed.
        </div>
      </div>
    </div>
  )
}

function FanIcon() {
  return (
    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy/50">
      <svg viewBox="0 0 64 64" className="h-11 w-11">
        <g style={{ transformOrigin: '32px 32px', animation: 'hspin 3.4s linear infinite' }}>
          <g fill="#7cc4ff">
            <path d="M32 29c0-9-2-14-10-16 2 8 4 12 10 16z" />
            <path d="M35 33c8 4 13 4 18-2-8-3-13-3-18 2z" />
            <path d="M29 35c2 9 6 13 13 13-4-7-7-11-13-13z" />
          </g>
        </g>
        <circle cx="32" cy="32" r="7" fill="#9aa4b2" />
        <circle cx="32" cy="32" r="3" fill="#ffb547" />
      </svg>
      <style>{`@keyframes hspin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}
