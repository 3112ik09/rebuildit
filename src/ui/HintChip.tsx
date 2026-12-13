import { useStore, useNextPart } from '../store'
import { t } from '../data/strings'

/** The one line that tells the student what to do next. */
export function HintChip() {
  const lang = useStore((s) => s.lang)
  const mode = useStore((s) => s.mode)
  const hint = useStore((s) => s.hint)
  const exploded = useStore((s) => s.exploded)
  const pickedId = useStore((s) => s.pickedId)
  const quizFor = useStore((s) => s.quizFor)
  const completed = useStore((s) => s.completed)
  const running = useStore((s) => s.running)
  const next = useNextPart()

  // while the object is being played, the caption is the instruction
  if (quizFor || completed || running) return null

  // a transient message (wrong part, "pick one first") always wins
  if (hint) {
    return (
      <Chip tone="warn" key={hint}>
        {hint}
      </Chip>
    )
  }

  if (mode === 'explore') return <Chip>{t('tapAPart', lang)}</Chip>

  if (mode === 'tear') {
    return <Chip>{exploded ? t('tearApartHint', lang) : t('shakeHint', lang)}</Chip>
  }

  if (mode === 'rebuild' && next) {
    return (
      <Chip tone="action">
        <span className="flex flex-col items-center gap-0.5">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: next.color }} />
            <span>
              {t('placeNext', lang)} <b className="font-bold">{next.name[lang]}</b>
            </span>
          </span>
          {/* the how-to only while nothing is in hand: once picked up, it is obvious */}
          {!pickedId && (
            <span className="text-[0.66rem] text-white/50">{t('dragOrTap', lang)}</span>
          )}
        </span>
      </Chip>
    )
  }

  return null
}

function Chip({
  children,
  tone = 'info',
}: {
  children: React.ReactNode
  tone?: 'info' | 'warn' | 'action'
}) {
  const tones = {
    info: 'glass text-white/70',
    warn: 'bg-amber/20 border border-amber/40 text-amber anim-shake',
    action: 'bg-cyan/12 border border-cyan/35 text-white/90',
  }
  return (
    <div className="pointer-events-none flex justify-center px-4">
      <div
        className={`anim-chip flex max-w-full items-center gap-2 rounded-full px-3.5 py-2 text-center text-[0.72rem] leading-tight ${tones[tone]}`}
      >
        {children}
      </div>
    </div>
  )
}
