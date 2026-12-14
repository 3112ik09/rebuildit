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

---

## Deploy

The build is a static site, deployed on Vercel from this repository — every push to
`main` goes live automatically. The config is in `vercel.json`.

On the phone, open the deployed link in Chrome → ⋮ → **Add to Home screen**. It then
opens full screen.

---

## What's next

- Camera recognition of a real object with an on-device vision model
- An offline AI tutor (a local LLM on the phone) for free-form questions
- Voice questions by speech-to-text
- More objects: mixer, geyser, induction cooktop

---

## Layout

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

---

## Copyright

© 2026 Ishant Kukreti. All rights reserved.

This repository is published for evaluation and demonstration purposes. No licence is
granted to copy, modify, redistribute or use this code or its designs, in whole or in
part, without the author's written permission.
