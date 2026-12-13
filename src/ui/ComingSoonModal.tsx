import { useStore } from '../store'
import { t, tList } from '../data/strings'
import { click } from '../lib/sound'

/**
 * The honest placeholder. It says plainly that camera scan and the offline
 * tutor are not in this build, so nothing on screen can be mistaken for a
 * feature that already works.
 */
export function ComingSoonModal() {
  const lang = useStore((s) => s.lang)
  const modal = useStore((s) => s.modal)
  const setModal = useStore((s) => s.setModal)

  if (modal !== 'camera') return null

  const close = () => {
    click()
    setModal('none')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/75 px-5 backdrop-blur-sm anim-fade"
      onClick={close}
    >
      <div
        className="anim-pop glass w-full max-w-sm overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative grid h-32 place-items-center overflow-hidden bg-navy/60">
          <ScanAnimation />
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold">{t('cameraTitle', lang)}</h3>
            <span className="rounded-full bg-amber/20 px-2 py-0.5 text-[0.62rem] font-bold text-amber">
              {t('comingSoon', lang)}
            </span>
          </div>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-white/70">{t('cameraBody', lang)}</p>

          <div className="mt-4 border-t border-white/10 pt-3">
            <div className="mb-2 text-[0.62rem] font-bold uppercase tracking-widest text-white/35">
              {t('roadmapTitle', lang)}
            </div>
            <ul className="grid gap-1.5">
              {tList('roadmap', lang).map((r) => (
                <li key={r} className="flex gap-2 text-[0.76rem] text-white/60">
                  <span className="text-white/25">○</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={close}
            className="mt-5 w-full rounded-2xl bg-white/92 py-3 text-sm font-bold text-navy active:scale-[0.98] transition"
          >
            {t('gotIt', lang)}
          </button>
        </div>
      </div>
    </div>
  )
}

function ScanAnimation() {
  return (
    <div className="relative grid h-full w-full place-items-center">
      <div className="text-4xl opacity-30">🪭</div>
      {/* viewfinder corners */}
      {[
        'left-8 top-6 border-l-2 border-t-2 rounded-tl-lg',
        'right-8 top-6 border-r-2 border-t-2 rounded-tr-lg',
        'left-8 bottom-6 border-l-2 border-b-2 rounded-bl-lg',
        'right-8 bottom-6 border-r-2 border-b-2 rounded-br-lg',
      ].map((c) => (
        <span key={c} className={`absolute h-5 w-5 border-cyan/70 ${c}`} />
      ))}
      <span
        className="absolute inset-x-8 h-px bg-cyan/80"
        style={{
          boxShadow: '0 0 12px 2px rgba(0,229,255,0.6)',
          animation: 'scanline 2.1s ease-in-out infinite',
        }}
      />
      <style>{`@keyframes scanline{0%{top:1.5rem}50%{top:calc(100% - 1.5rem)}100%{top:1.5rem}}`}</style>
    </div>
  )
}
