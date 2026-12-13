# RebuildIt — Learn Science by Putting Things Back Together

A mobile-first web demo for hands-on science learning.

A student takes a ceiling fan apart, then rebuilds it piece by piece. Each part that
snaps home explains what it does and the physics behind it, then asks one question.

**Everything in this demo runs on the device, with no backend, no network calls and no
accounts.** Open it once and it works offline.

---

## Run it

```bash
npm install
npm run dev      # then open the Network URL on your phone, same Wi-Fi
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

Designed for **390 × 844 portrait**. Test in Chrome DevTools device mode, or on a real
Android phone (haptics and motion sensors only work on a real device).

## Deploy

The build is a static site. Both config files are already here:

- **Vercel** — `npx vercel --prod` (or import the repo; it reads `vercel.json`)
- **Netlify** — `npx netlify deploy --prod` (it reads `netlify.toml`)

On the phone, open the deployed link in Chrome → ⋮ → **Add to Home screen**. It then
opens full screen, which is what you want for the demo recording.

---

## What works right now

| | Feature |
|---|---|
| ✅ | **Explore** — orbit, pinch, tap any part for What / Why / Physics |
| ✅ | **Tear apart** — staggered spring explode, tap a part for "what happens without it" |
| ✅ | **Rebuild** — drag a part in, or tap the part then tap the glowing slot |
| ✅ | Correct-order enforcement, with a shake, a buzz and a hint when it's wrong |
| ✅ | A quiz after every part, with scoring |
| ✅ | Completion — the fan powers on, blades spin, airflow streams, confetti |
| ✅ | **Read aloud** in English and Hindi (`speechSynthesis`, en-IN / hi-IN) |
| ✅ | **Full Hindi translation** of every string, not just labels |
| ✅ | **Haptics** on snap, error and completion (`navigator.vibrate`, Android) |
| ✅ | **Tilt to look around** (gyroscope, with the iOS permission tap) |
| ✅ | **Shake to tear apart** (accelerometer) |
| ✅ | Synthesized sound — snap, bonk, chime, power-up whoosh (no audio files) |
| ✅ | Works offline after first load |

## What is honestly *not* in this build

These are labelled "coming in prototype" in the app itself and are never shown as
working. The camera button opens a modal that says so plainly.

- Camera recognition of a real object with an on-device vision model
- The offline AI tutor (a local LLM on the phone) for free-form questions
- Voice questions by speech-to-text
- More objects: torch, electric bell, DC motor

---

## Tech

Vite · React 19 · TypeScript · Three.js via React Three Fiber · drei · Zustand ·
Tailwind CSS v4 · canvas-confetti · Web Audio API · Web Speech API.

**No 3D model files.** Every part is built from Three.js primitives in
[`src/three/PartGeometry.tsx`](src/three/PartGeometry.tsx). That keeps the download
tiny, makes each part separately named and positioned (which is what drag-and-snap
needs), and means a new object is a data change, not an asset pipeline.

**No animation library.** Springs are a 40-line integrator in
[`src/lib/spring.ts`](src/lib/spring.ts), stepped by hand inside `useFrame`.
`@react-spring/three` has not caught up with React 19 + R3F v9, and writing it
directly gives frame-rate-independent stepping, per-part stagger and overshoot
control with zero dependencies.

### Layout

```
src/
  App.tsx              screen router; lazy-loads the 3D chunk
  store.ts             Zustand: screen, mode, placed parts, score, language
  types.ts
  data/
    fan.ts             all six parts: geometry, layout, EN + HI content, quizzes
    strings.ts         every UI string, EN + HI
  three/
    LessonCanvas.tsx   canvas, lights, environment, per-mode camera rig
    Fan.tsx            assembles the parts and owns the snap rules
    Part.tsx           one part: tap, drag-on-plane, springs, spin
    PartGeometry.tsx   the procedural shapes
    Ghost.tsx          the pulsing slot for the next part
    Airflow.tsx        the air the finished fan pushes
    SnapBurst.tsx      sparkle when a part lands
  ui/
    Splash · Home · Lesson · TopBar · ModeSwitch · HintChip
    InfoSheet · QuizCard · Completion · ComingSoonModal
  lib/
    spring.ts · sound.ts · haptics.ts · speech.ts · motion.ts · sprite.ts
```

### Adding another object

Everything about the fan lives in `src/data/fan.ts`. A new object needs a new data
file of the same shape, plus a `case` in `PartGeometry.tsx` for any shape that is not
already a primitive. No new interaction code.

---

## Recording the demo video

1. Open the deployed link on the phone, Add to Home screen, launch it from there.
2. Do Not Disturb on, brightness up, use the built-in screen recorder.
3. Home → Ceiling Fan → **Explore** (tap the stator, hit Read aloud) → **Tear apart**
   (tap the capacitor, read "without it") → **Rebuild** all six → the fan powers on.
4. Aim for 40–60 s, then trim.

## Honesty rule

No planned feature is ever shown as working, in the app or in the video. Anything not
built yet is behind a clearly marked "coming in prototype" label.
