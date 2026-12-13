import { useEffect } from 'react'
import { useStore } from '../store'
import { t } from '../data/strings'

export function Splash() {
  const lang = useStore((s) => s.lang)
  const setScreen = useStore((s) => s.setScreen)

  useEffect(() => {
    const id = window.setTimeout(() => setScreen('home'), 1600)
    return () => window.clearTimeout(id)
  }, [setScreen])

  return (
    <div
      className="fixed inset-0 grid place-items-center anim-fade"
      style={{ background: 'radial-gradient(circle at 50% 35%, #1b2350 0%, #0b1026 70%)' }}
      onClick={() => setScreen('home')}
    >
      <div className="flex flex-col items-center gap-5 px-8 text-center">
        <Logo />
        <div>
          <h1 className="text-[2.6rem] leading-none font-extrabold tracking-tight">
            Rebuild<span className="text-sky">It</span>
          </h1>
          <p className="mt-3 max-w-[18rem] text-sm text-white/55">{t('tagline', lang)}</p>
        </div>
      </div>
    </div>
  )
}

function Logo() {
  return (
    <div className="relative grid h-24 w-24 place-items-center">
      <div className="absolute inset-0 rounded-full bg-sky/20 blur-2xl" />
      <svg viewBox="0 0 64 64" className="relative h-20 w-20">
        <g style={{ transformOrigin: '32px 32px', animation: 'spin 6s linear infinite' }}>
          <g fill="#7cc4ff">
            <path d="M32 29c0-9-2-14-10-16 2 8 4 12 10 16z" />
            <path d="M35 33c8 4 13 4 18-2-8-3-13-3-18 2z" />
            <path d="M29 35c2 9 6 13 13 13-4-7-7-11-13-13z" />
          </g>
        </g>
        <circle cx="32" cy="32" r="7.5" fill="#9aa4b2" />
        <circle cx="32" cy="32" r="3.2" fill="#ffb547" />
      </svg>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}
