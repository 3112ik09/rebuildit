import { useStore } from '../store'
import { t } from '../data/strings'
import { OBJECTS } from '../data/objects'
import type { LaidOutObject } from '../data/registry'
import { unlockAudio, click } from '../lib/sound'
import { hapticTap } from '../lib/haptics'
import { LangToggle } from './TopBar'

export function Home() {
  const lang = useStore((s) => s.lang)
  const openObject = useStore((s) => s.openObject)
  const setModal = useStore((s) => s.setModal)

  const open = (o: LaidOutObject) => {
    unlockAudio() // first user gesture: unlock Web Audio for the whole session
    click()
    hapticTap()
    openObject(o.id)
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
          className="glass anim-fade mb-6 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition active:scale-[0.98]"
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

        <div className="grid gap-3 pb-6">
          {OBJECTS.map((o, i) => (
            <ObjectCard key={o.id} object={o} lang={lang} index={i} onOpen={() => open(o)} />
          ))}
        </div>

        <div className="mt-auto pb-4 pt-4 text-center text-[0.68rem] leading-relaxed text-white/25">
          iQOO Builders Cup · Smart Education
          <br />
          Everything in this demo runs on the phone, with no internet needed.
        </div>
      </div>
    </div>
  )
}

function ObjectCard({
  object,
  lang,
  index,
  onOpen,
}: {
  object: LaidOutObject
  lang: 'en' | 'hi'
  index: number
  onOpen: () => void
}) {
  // the lead object gets the hero treatment, the rest a compact row
  const hero = index === 0
  return (
    <button
      onClick={onOpen}
      style={{ animationDelay: `${index * 60}ms` }}
      className={`anim-pop relative w-full overflow-hidden rounded-3xl text-left transition active:scale-[0.985] ${
        hero ? 'border border-sky/25 p-5' : 'glass p-4'
      }`}
      {...(hero
        ? {
            // only the hero card carries the gradient; the rest stay quiet
            'data-hero': true,
          }
        : {})}
    >
      {hero && (
        <>
          <span
            className="absolute inset-0 -z-10"
            style={{ background: 'linear-gradient(140deg, rgba(124,196,255,0.22), rgba(27,35,80,0.55))' }}
          />
          <span className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-sky/20 blur-3xl" />
        </>
      )}

      <div className="relative flex items-center gap-4">
        <span
          className={`grid shrink-0 place-items-center rounded-2xl bg-navy/50 ${
            hero ? 'h-14 w-14 text-3xl' : 'h-11 w-11 text-xl'
          }`}
        >
          {object.icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block font-bold ${hero ? 'text-lg' : 'text-base'}`}>
            {object.name[lang]}
          </span>
          <span className="mt-0.5 block text-xs leading-snug text-white/55">
            {object.blurb[lang]}
          </span>
          <span className="mt-1 block text-[0.68rem] text-white/35">
            {object.parts.length} {t('parts', lang)}
          </span>
        </span>
        {hero && (
          <span className="rounded-full bg-mint/20 px-3 py-1 text-[0.68rem] font-semibold text-mint">
            {t('liveNow', lang)}
          </span>
        )}
      </div>

      {hero && (
        <span className="relative mt-4 block w-full rounded-xl bg-white/90 py-2.5 text-center text-sm font-bold text-navy">
          {t('start', lang)}
        </span>
      )}
    </button>
  )
}
