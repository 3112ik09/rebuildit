import { useCallback, useEffect, useRef, useState } from 'react'
import { CEILING_FAN, PART_ORDER, partById } from '../data/fan'
import { useStore } from '../store'
import { t } from '../data/strings'
import { Part } from './Part'
import { Ghost } from './Ghost'
import { Airflow } from './Airflow'
import { SnapBurst } from './SnapBurst'
import { bonk, ding, snap as snapSound, whoosh } from '../lib/sound'
import { hapticError, hapticSnap, hapticWin } from '../lib/haptics'
import confetti from 'canvas-confetti'
import type { Vec3 } from '../types'

export function Fan() {
  const mode = useStore((s) => s.mode)
  const placed = useStore((s) => s.placed)
  const lang = useStore((s) => s.lang)
  const completed = useStore((s) => s.completed)

  const [burst, setBurst] = useState<{ at: Vec3; n: number }>({ at: [0, 0, 0], n: 0 })
  const celebrated = useRef(false)

  const nextId = PART_ORDER[placed.length] ?? null
  const nextPart = nextId ? partById(nextId)! : null

  /** the one rule that decides whether a part goes in */
  const accept = useCallback(
    (id: string) => {
      const s = useStore.getState()
      const ok = s.tryPlace(id)
      if (ok) {
        const p = partById(id)!
        snapSound()
        hapticSnap()
        setBurst((b) => ({ at: p.position, n: b.n + 1 }))
      } else {
        const want = partById(PART_ORDER[s.placed.length])
        bonk()
        hapticError()
        s.reject(id)
        s.setHint(want ? `${t('notYet', lang)} ${want.name[lang]}` : null)
        window.setTimeout(() => {
          if (useStore.getState().hint) useStore.getState().setHint(null)
        }, 2200)
      }
      return ok
    },
    [lang],
  )

  const onDrop = useCallback(
    (id: string, near: boolean) => {
      const s = useStore.getState()
      if (!near) {
        // dropped nowhere near the slot: it springs back, no telling-off
        if (s.pickedId === id) s.pick(null)
        return
      }
      accept(id)
    },
    [accept],
  )

  const onTapGhost = useCallback(() => {
    const s = useStore.getState()
    if (!s.pickedId) {
      s.setHint(t('dragOrTap', lang))
      window.setTimeout(() => {
        if (useStore.getState().hint) useStore.getState().setHint(null)
      }, 2200)
      return
    }
    accept(s.pickedId)
  }, [accept, lang])

  // the fan powers on: whoosh, chime, haptic, confetti. Once only.
  useEffect(() => {
    if (!completed) {
      celebrated.current = false
      return
    }
    if (celebrated.current) return
    celebrated.current = true
    whoosh(2.4)
    ding()
    hapticWin()
    const id = window.setTimeout(() => {
      confetti({
        particleCount: 140,
        spread: 90,
        origin: { y: 0.65 },
        colors: ['#7cc4ff', '#ffb547', '#5ee6b0', '#00e5ff', '#f4f4f6'],
        disableForReducedMotion: true,
      })
    }, 350)
    return () => window.clearTimeout(id)
  }, [completed])

  return (
    <group position={[0, -0.55, 0]}>
      {/* the hanging hook, always there: it is what the canopy covers */}
      <mesh position={[0, 1.84, 0]}>
        <torusGeometry args={[0.09, 0.022, 8, 16]} />
        <meshStandardMaterial color="#6b7280" metalness={0.8} roughness={0.3} />
      </mesh>

      {CEILING_FAN.parts.map((p, i) => (
        <Part key={p.id} part={p} index={i} onDrop={onDrop} />
      ))}

      {mode === 'rebuild' && nextPart && <Ghost part={nextPart} onTapGhost={onTapGhost} />}

      <SnapBurst at={burst.at} trigger={burst.n} />
      <Airflow active={completed} />
    </group>
  )
}
