# RebuildIt — Learn Science by Putting Things Back Together

A mobile-first web demo for hands-on science learning.

A student takes an everyday object apart, then rebuilds it piece by piece. Each part
that snaps home explains what it does and the physics behind it, then asks one
question. Four objects are built: a **ceiling fan**, a **torch**, an **electric bell**
and a **DC motor**.

**Everything in this demo runs on the device, with no backend, no network calls and no
accounts.** Open it once and it works offline.

Built for students in Class 8–12, especially in Hindi-medium and government schools,
where science is taught from diagrams of machines no student has ever opened. Every
screen is in English and Hindi, including the read-aloud voice.

---

## Try it

| | |
|---|---|
| **Live demo** | **https://rebuildit-demo.vercel.app** |
| **Walk-through video** | https://www.loom.com/share/d4efdfa14d6d475084f2cd40e1aea122 |

Open the live demo **on an Android phone in Chrome**. It is built for a portrait phone
screen, and the tilt, shake and haptics only do anything on a real device — on a laptop
you will see a weaker version of the app than it actually is.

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
| ✅ | **Four objects**, 21 parts in all, each with its own finale |
| ✅ | **Explore** — orbit, pinch, tap any part for What / Why / Physics |
| ✅ | **See it working** — play the object as a working machine, in slow motion, and step through how it works. Each step draws the physics over the object: current running along the wires, a field spreading out of a coil, force arrows, which way a part turns. Swipe or use the arrows; tap a part to jump to its step |
| ✅ | **Tear apart** — staggered spring explode, tap a part for "what happens without it" |
| ✅ | **Rebuild** — drag a part in, or tap the part then tap the glowing slot |
| ✅ | Correct-order enforcement, with a shake, a buzz and a hint when it's wrong |
| ✅ | A quiz after every part, with scoring |
| ✅ | Each object comes to life: the fan blows air, the torch shines a beam, the bell buzzes against its gong, the motor spins up |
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
- More objects: mixer, geyser, induction cooktop

---

## Tech

Vite · React 19 · TypeScript · Three.js via React Three Fiber · drei · Zustand ·
Tailwind CSS v4 · canvas-confetti · Web Audio API · Web Speech API.

**No 3D model files.** Every part is built from Three.js primitives in
[`src/three/PartGeometry.tsx`](src/three/PartGeometry.tsx). That keeps the download
tiny, makes each part separately named and positioned (which is what drag-and-snap
needs), and means a new object is a data change, not an asset pipeline.

**Objects are data.** One file per object under `src/data/`, listing each part's
shape, where it belongs, where it flies to when the object is torn apart, its
English and Hindi content, and its quiz. The tray layout and the catch radius for
each part are *derived* in [`src/data/registry.ts`](src/data/registry.ts), so adding
an object never means hand-placing tray coordinates or tuning per-part scales.

**No animation library.** Springs are a 40-line integrator in
[`src/lib/spring.ts`](src/lib/spring.ts), stepped by hand inside `useFrame`.
`@react-spring/three` has not caught up with React 19 + R3F v9, and writing it
directly gives frame-rate-independent stepping, per-part stagger and overshoot
control with zero dependencies.

### Layout

```
src/
  App.tsx              screen router; lazy-loads the 3D chunk
  store.ts             Zustand: screen, open object, mode, placed parts, score, language
  types.ts
  data/
    fan.ts torch.ts bell.ts motor.ts   one file per object: parts, EN + HI, quizzes
    objects.ts         the catalogue
    registry.ts        derives tray layout and snap radius from the data
    extents.ts         rough size of every shape, shared by layout and hit testing
    strings.ts         every UI string, EN + HI
  three/
    LessonCanvas.tsx   canvas, lights, environment, per-object camera rig
    Assembly.tsx       renders one object and owns the snap rules
    Part.tsx           one part: tap, drag-on-plane, springs, spin, buzz, glow
    PartGeometry.tsx   the procedural shapes, one case per shape id
    Scenery.tsx        the fixed context: ceiling hook, torch casing, bell board, bench
    Ghost.tsx          the pulsing slot for the next part
    Airflow.tsx        the air the finished fan pushes
    Beam.tsx           the torch beam
    SnapBurst.tsx      sparkle when a part lands
  ui/
    Splash · Home · Lesson · TopBar · ModeSwitch · HintChip
    InfoSheet · QuizCard · Completion · ComingSoonModal
  lib/
    spring.ts · sound.ts · haptics.ts · speech.ts · motion.ts · sprite.ts
```

### Adding another object

1. Write `src/data/<thing>.ts` in the same shape as the others: parts with an order,
   a position, an explode offset, EN + HI content and a quiz, plus the per-mode
   camera framing in `layout`.
2. Add each new shape id to `ShapeId` in `types.ts`, give it a rough size in
   `data/extents.ts`, and draw it as a `case` in `PartGeometry.tsx`.
3. Add it to the list in `data/objects.ts`.

No new interaction code: tap, drag, snap, order checking, quizzes, scoring and the
tray all come for free. Give the object an `effect` of `airflow`, `beam`, `ring` or
`sparks`, and mark parts with `spinAxis`, `glows` or `vibrates` to say what they do
once it is running.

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
