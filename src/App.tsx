import { Suspense, lazy, useEffect } from 'react'
import { useStore } from './store'
import { Splash } from './ui/Splash'
import { Home } from './ui/Home'
import { ComingSoonModal } from './ui/ComingSoonModal'

/**
 * Three.js is by far the heaviest part of the bundle and nothing on the
 * splash or home screen needs it, so it loads as its own chunk. The chunk is
 * prefetched while the student is reading the home screen, which makes the
 * tap on "Start" feel instant even on a slow connection.
 */
const loadLesson = () => import('./ui/Lesson')
const Lesson = lazy(loadLesson)

export default function App() {
  const screen = useStore((s) => s.screen)

  useEffect(() => {
    if (screen === 'home') void loadLesson()
  }, [screen])

  return (
    <>
      {screen === 'splash' && <Splash />}
      {screen === 'home' && <Home />}
      {screen === 'lesson' && (
        <Suspense fallback={<LoadingScene />}>
          <Lesson />
        </Suspense>
      )}
      <ComingSoonModal />
    </>
  )
}

function LoadingScene() {
  return (
    <div className="fixed inset-0 grid place-items-center bg-navy">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-sky" />
        <span className="text-xs text-white/40">Loading the fan…</span>
      </div>
    </div>
  )
}
