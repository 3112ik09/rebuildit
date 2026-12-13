import { useCallback, useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { useStore } from '../store'
import { t } from '../data/strings'
import type { LaidOutObject } from '../data/registry'
import type { Vec3 } from '../types'
import { Part } from './Part'
import { Ghost } from './Ghost'
import { Airflow } from './Airflow'
import { Beam } from './Beam'
import { SnapBurst } from './SnapBurst'
import { Scenery } from './Scenery'
import { Viz } from './Viz'
import { bonk, ding, snap as snapSound, whoosh, bell as bellSound, motorHum } from '../lib/sound'
import { hapticError, hapticSnap, hapticWin } from '../lib/haptics'

/**
 * Renders one object: its scenery, its parts, the slot for the next part,
 * and whatever it does once it is finished. Owns the single rule that
 * decides whether a part goes in.
 */
export function Assembly({ object }: { object: LaidOutObject }) {
  const mode = useStore((s) => s.mode)
  const placed = useStore((s) => s.placed)
  const lang = useStore((s) => s.lang)
  const completed = useStore((s) => s.completed)
  const running = useStore((s) => s.running)
  const runStep = useStore((s) => s.runStep)
  // the object is working, whether it was just rebuilt or is being played
  const live = completed || running

  const [burst, setBurst] = useState<{ at: Vec3; n: number }>({ at: [0, 0, 0], n: 0 })
  const celebrated = useRef(false)

  const parts = object.parts
  const nextPart = parts[placed.length] ?? null

  const accept = useCallback(
    (id: string) => {
      const s = useStore.getState()
      const ok = s.tryPlace(id)
      if (ok) {
        const p = parts.find((x) => x.id === id)!
        snapSound()
        hapticSnap()
        setBurst((b) => ({ at: p.position, n: b.n + 1 }))
      } else {
        const want = parts[s.placed.length]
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
    [lang, parts],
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

  // the object comes to life. Each one sounds like itself.
  useEffect(() => {
    if (!completed) {
      celebrated.current = false
      return
    }
    if (celebrated.current) return
    celebrated.current = true
    ding()
    hapticWin()
    if (object.effect === 'airflow') whoosh(2.4)
    else if (object.effect === 'ring') bellSound()
    else if (object.effect === 'sparks') motorHum(2.6)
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
  }, [completed, object.effect])

  // playing the object in Explore sounds like the object, once, at the top of
  // the run. It is deliberately not looped: at quarter speed a looped sample
  // would drift out of step with what is on screen
  const sfxOn = useStore((s) => s.sfxOn)
  useEffect(() => {
    if (!running || !sfxOn) return
    if (object.effect === 'airflow') whoosh(2.4)
    else if (object.effect === 'ring') bellSound(4)
    else if (object.effect === 'sparks') motorHum(2.6)
  }, [running, sfxOn, object.effect])

  const beamFrom = parts.find((p) => p.glows)?.position ?? [0, 0, 0]

  return (
    <group position={object.layout.offset}>
      <Scenery objectId={object.id} />

      {parts.map((p, i) => (
        <Part key={p.id} part={p} index={i} onDrop={onDrop} />
      ))}

      {mode === 'rebuild' && nextPart && <Ghost part={nextPart} onTapGhost={onTapGhost} />}

      {/* the physics of the beat on screen, drawn over the object */}
      {running && <Viz viz={object.cycle.steps[runStep]?.viz} />}

      <SnapBurst at={burst.at} trigger={burst.n} />
      {object.effect === 'airflow' && <Airflow active={live} />}
      {object.effect === 'beam' && <Beam active={live} from={beamFrom} />}
    </group>
  )
}
