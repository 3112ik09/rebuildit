import type { ObjectDef } from '../types'

/**
 * Ceiling fan, built from Three.js primitives.
 * Units: 1 unit ~= 10 cm. Assembled fan hangs from the top, centred near the origin.
 * Rebuild order is the `order` field: canopy -> downrod -> stator -> rotor -> capacitor -> blades.
 */
export const CEILING_FAN: ObjectDef = {
  id: 'ceiling_fan',
  name: { en: 'Ceiling Fan', hi: 'छत का पंखा' },
  blurb: {
    en: 'Turning electricity into a breeze',
    hi: 'बिजली से हवा कैसे बनती है',
  },
  icon: '🪭',
  concepts: {
    en: ['Electromagnetism', 'Induction motor', 'Capacitor phase shift', "Newton's 3rd law"],
    hi: ['विद्युतचुंबकत्व', 'प्रेरण मोटर', 'कैपेसिटर फेज़ शिफ्ट', 'न्यूटन का तीसरा नियम'],
  },
  finale: { en: 'Fan rebuilt!', hi: 'पंखा तैयार!' },
  effect: 'airflow',
  cycle: {
    steps: [
      {
        part: 'capacitor',
        viz: {
          kind: 'current',
          path: [[0, 1.55, 0], [0, 0.95, 0], [0.33, 0.9, 0], [0.33, 0.64, 0]],
        },
        text: {
          en: 'Switch on. Mains current reaches the capacitor, which sends a second current to the starting winding, out of step with the first.',
          hi: 'स्विच ऑन। मेन्स करंट कैपेसिटर तक पहुँचता है, जो स्टार्टिंग वाइंडिंग को दूसरा करंट भेजता है, पहले से थोड़ा पीछे।',
        },
      },
      {
        part: 'stator',
        viz: { kind: 'field', at: [0, 0.35, 0], radius: 0.62, spin: true },
        text: {
          en: 'Two out-of-step currents in the stator windings add up to a magnetic field that rotates around the stator, though nothing has moved yet.',
          hi: 'स्टेटर की वाइंडिंग में दो अलग-अलग समय के करंट मिलकर एक घूमता चुंबकीय क्षेत्र बनाते हैं, जबकि अभी कुछ भी हिला नहीं है।',
        },
      },
      {
        part: 'rotor',
        viz: { kind: 'spin', at: [0, 0.35, 0], axis: 'y', radius: 0.78 },
        text: {
          en: 'The rotating field cuts through the rotor and induces currents in it. Those currents make their own field, and the rotor is dragged after the one that created it.',
          hi: 'घूमता क्षेत्र रोटर को काटता है और उसमें करंट पैदा करता है। वह करंट अपना क्षेत्र बनाता है, और रोटर उसी के पीछे खिंच जाता है।',
        },
      },
      {
        part: 'blades',
        viz: {
          kind: 'force',
          arrows: [
            { at: [0.95, 0.16, 0], dir: [0, -1, 0], scale: 0.8 },
            { at: [-0.95, 0.16, 0], dir: [0, -1, 0], scale: 0.8 },
          ],
        },
        text: {
          en: 'The rotor carries the blades round with it. Each blade is set at an angle, so it slices in at the top and throws air downward.',
          hi: 'रोटर पंखुड़ियों को अपने साथ घुमाता है। हर पंखुड़ी तिरछी लगी है, इसलिए वह ऊपर से हवा काटकर नीचे फेंकती है।',
        },
      },
      {
        part: 'blades',
        viz: {
          kind: 'force',
          arrows: [
            // Action and reaction share one origin on the blade and point
            // opposite ways. Offsetting them vertically made them read as two
            // unrelated arrows rather than one pair.
            { at: [0.95, 0.2, 0], dir: [0, -1, 0], color: '#5ee6b0', scale: 0.8 },
            { at: [0.95, 0.2, 0], dir: [0, 1, 0], color: '#ffb547', scale: 0.8 },
          ],
        },
        text: {
          en: 'The blade pushes air down, so the air pushes the blade up by exactly as much. That is Newton\'s third law, and it is why the fan hangs heavier than it weighs.',
          hi: 'पंखुड़ी हवा को नीचे धकेलती है, तो हवा भी पंखुड़ी को उतना ही ऊपर धकेलती है। यही न्यूटन का तीसरा नियम है।',
        },
      },
    ],
  },
  layout: {
    offset: [0, -0.55, 0],
    trayY: -0.72,
    trayZ: 0.75,
    trayHalfWidth: 0.95,
    explore: { dist: 5.5, y: 0.35, theta: 0.22, phi: 1.18 },
    tear: { dist: 6.6, y: 0.28, theta: 0.18, phi: 1.2 },
    rebuild: { dist: 6.5, y: 0.05, theta: 0, phi: 1.26 },
    done: { dist: 6.4, y: -1.05, theta: 0.25, phi: 1.36 },
  },
  parts: [
    {
      id: 'canopy',
      shape: 'fan_canopy',
      order: 1,
      name: { en: 'Canopy', hi: 'कैनोपी (ढक्कन)' },
      color: '#f4f4f6',
      roughness: 0.35,
      metalness: 0.1,
      position: [0, 1.6, 0],
      explodeOffset: [0, 0.72, 0],
      what: {
        en: 'Covers the top where the fan meets the ceiling and hides the wiring.',
        hi: 'जहाँ पंखा छत से जुड़ता है, वहाँ ऊपर का हिस्सा ढकती है और तारों को छिपाती है।',
      },
      why: {
        en: 'Keeps the wires safe and the fan neat, and it hides the hook that holds the whole fan up.',
        hi: 'तारों को सुरक्षित रखती है, पंखे को साफ़-सुथरा दिखाती है, और पूरे पंखे को टाँगने वाले हुक को छिपाती है।',
      },
      physics: {
        en: "The ceiling hook carries the fan's full weight: the upward tension in the hook balances the downward pull of gravity.",
        hi: 'छत का हुक पंखे का पूरा भार उठाता है: हुक में ऊपर की ओर तनाव, गुरुत्वाकर्षण के नीचे की ओर खिंचाव को संतुलित करता है।',
      },
      ifMissing: {
        en: 'Live wires are exposed at the ceiling. Unsafe, even though the fan would still spin.',
        hi: 'छत पर खुले बिजली के तार दिख जाएँगे। पंखा चलेगा, लेकिन यह असुरक्षित है।',
      },
      quiz: {
        q: {
          en: 'Which force does the ceiling hook balance?',
          hi: 'छत का हुक किस बल को संतुलित करता है?',
        },
        options: {
          en: ['Friction', 'Gravity', 'Magnetism', 'Air pressure'],
          hi: ['घर्षण', 'गुरुत्वाकर्षण', 'चुंबकत्व', 'वायुदाब'],
        },
        answer: 1,
      },
    },
    {
      id: 'downrod',
      shape: 'fan_downrod',
      order: 2,
      name: { en: 'Downrod', hi: 'डाउनरोड (छड़)' },
      color: '#9aa4b2',
      roughness: 0.3,
      metalness: 0.7,
      position: [0, 1.0, 0],
      explodeOffset: [-0.85, 0.3, 0.1],
      what: {
        en: 'A metal rod that hangs the motor a little below the ceiling.',
        hi: 'एक धातु की छड़ जो मोटर को छत से थोड़ा नीचे टाँगती है।',
      },
      why: {
        en: 'It gives the blades room to breathe. Pressed flat against the ceiling, a fan can barely pull in any air.',
        hi: 'यह पंखुड़ियों को जगह देती है। छत से सटा पंखा हवा खींच ही नहीं पाता।',
      },
      physics: {
        en: 'Blades push air down, so air must flow in from above. The gap is the inlet: without it the fan starves and moves far less air.',
        hi: 'पंखुड़ियाँ हवा नीचे धकेलती हैं, तो हवा ऊपर से आनी चाहिए। यह खाली जगह हवा का रास्ता है: इसके बिना पंखा बहुत कम हवा देता है।',
      },
      ifMissing: {
        en: 'The motor sits flat on the ceiling. The blades spin but almost no air reaches you.',
        hi: 'मोटर छत से चिपक जाएगी। पंखुड़ियाँ घूमेंगी, पर हवा लगभग नहीं आएगी।',
      },
      quiz: {
        q: {
          en: 'Why is a ceiling fan hung below the ceiling instead of flat against it?',
          hi: 'छत का पंखा छत से सटाकर नहीं, थोड़ा नीचे क्यों लटकाया जाता है?',
        },
        options: {
          en: ['To look taller', 'To cool the ceiling', 'So air can flow in from above', 'No real reason'],
          hi: ['ऊँचा दिखने के लिए', 'छत को ठंडा करने के लिए', 'ताकि ऊपर से हवा आ सके', 'कोई ख़ास वजह नहीं'],
        },
        answer: 2,
      },
    },
    {
      id: 'stator',
      shape: 'fan_stator',
      order: 3,
      name: { en: 'Stator', hi: 'स्टेटर (ताँबे की कुंडली)' },
      color: '#c8743a',
      roughness: 0.45,
      metalness: 0.55,
      position: [0, 0.35, 0],
      explodeOffset: [-0.95, -0.12, 0.15],
      what: {
        en: 'Fixed copper coils in the middle of the motor. They never move.',
        hi: 'मोटर के बीच में लगी ताँबे की स्थिर कुंडलियाँ। ये कभी नहीं घूमतीं।',
      },
      why: {
        en: 'When current flows, the coils become an electromagnet. No magnetic field means nothing is there to push the rotor.',
        hi: 'करंट बहने पर ये कुंडलियाँ विद्युतचुंबक बन जाती हैं। चुंबकीय क्षेत्र नहीं, तो रोटर को धकेलने वाला कुछ नहीं।',
      },
      physics: {
        en: 'An electric current in a coil of wire produces a magnetic field around it: electromagnetism (NCERT Class 10, Magnetic Effects of Electric Current).',
        hi: 'तार की कुंडली में बहता करंट उसके चारों ओर चुंबकीय क्षेत्र बनाता है: विद्युतचुंबकत्व (NCERT कक्षा 10, विद्युत धारा के चुंबकीय प्रभाव)।',
      },
      ifMissing: {
        en: 'No magnetic field at all. The fan is completely dead.',
        hi: 'कोई चुंबकीय क्षेत्र नहीं बनेगा। पंखा पूरी तरह बंद रहेगा।',
      },
      quiz: {
        q: {
          en: 'Current flowing through a coil of wire creates…',
          hi: 'तार की कुंडली में बहता करंट क्या बनाता है?',
        },
        options: {
          en: ['A magnetic field', 'Light', 'Sound', 'Only heat'],
          hi: ['चुंबकीय क्षेत्र', 'प्रकाश', 'ध्वनि', 'केवल गर्मी'],
        },
        answer: 0,
      },
    },
    {
      id: 'rotor',
      shape: 'fan_rotor',
      order: 4,
      name: { en: 'Rotor', hi: 'रोटर (घूमने वाला खोल)' },
      color: '#9aa4b2',
      roughness: 0.25,
      metalness: 0.65,
      position: [0, 0.35, 0],
      explodeOffset: [0.95, -0.12, 0.1],
      spinAxis: 'y',
      what: {
        en: 'The outer shell that spins around the stator. The blades bolt onto it.',
        hi: 'स्टेटर के चारों ओर घूमने वाला बाहरी खोल। पंखुड़ियाँ इसी पर कसी जाती हैं।',
      },
      why: {
        en: 'This is the only part of the motor that actually turns. Its rotation is what becomes airflow.',
        hi: 'मोटर का यही एक हिस्सा वास्तव में घूमता है। इसका घूमना ही हवा बनता है।',
      },
      physics: {
        en: "The stator's changing magnetic field induces currents in the rotor. Those currents feel a force in the same field, so the rotor is dragged around: an induction motor.",
        hi: 'स्टेटर का बदलता चुंबकीय क्षेत्र रोटर में करंट प्रेरित करता है। उस करंट पर उसी क्षेत्र में बल लगता है, जिससे रोटर घूमने लगता है: यही प्रेरण मोटर है।',
      },
      ifMissing: {
        en: 'There is nothing for the field to turn. No motion at all.',
        hi: 'चुंबकीय क्षेत्र को घुमाने के लिए कुछ नहीं बचेगा। कोई गति नहीं।',
      },
      quiz: {
        q: {
          en: 'What actually makes the rotor turn?',
          hi: 'रोटर को असल में क्या घुमाता है?',
        },
        options: {
          en: ['Gravity', 'Wind', 'A spring', 'Magnetic force'],
          hi: ['गुरुत्वाकर्षण', 'हवा', 'स्प्रिंग', 'चुंबकीय बल'],
        },
        answer: 3,
      },
    },
    {
      id: 'capacitor',
      shape: 'fan_capacitor',
      order: 5,
      name: { en: 'Capacitor', hi: 'कैपेसिटर (संधारित्र)' },
      color: '#ffb547',
      roughness: 0.5,
      metalness: 0.1,
      position: [0.33, 0.64, 0],
      explodeOffset: [0.95, 0.45, 0.3],
      what: {
        en: 'A small box wired to a second coil. It gives the motor the kick it needs to start.',
        hi: 'दूसरी कुंडली से जुड़ा एक छोटा डिब्बा। यह मोटर को चालू होने का धक्का देता है।',
      },
      why: {
        en: 'Household supply is single-phase, so on its own the motor only hums and sits still. Push the blades by hand and it does start, which proves the capacitor is only needed to get going.',
        hi: 'घर की सप्लाई सिंगल-फेज़ होती है, इसलिए अकेली मोटर सिर्फ़ गुनगुनाती है। हाथ से पंखुड़ी घुमा दें तो चल पड़ती है, यही दिखाता है कि कैपेसिटर सिर्फ़ शुरू करने के लिए चाहिए।',
      },
      physics: {
        en: 'It shifts the timing (phase) of the current in the second winding by about 90°. Two coils out of step make the magnetic field rotate instead of just flipping back and forth.',
        hi: 'यह दूसरी कुंडली में करंट का समय (फेज़) लगभग 90° आगे कर देता है। दो कुंडलियाँ अलग-अलग समय पर चलें तो चुंबकीय क्षेत्र घूमने लगता है, केवल आगे-पीछे नहीं होता।',
      },
      ifMissing: {
        en: 'The classic fault: the fan hums but will not start spinning on its own.',
        hi: 'सबसे आम ख़राबी: पंखा गुनगुनाता है पर खुद से चालू नहीं होता।',
      },
      quiz: {
        q: {
          en: "A ceiling fan hums but won't start spinning. What is most likely faulty?",
          hi: 'छत का पंखा गुनगुनाता है पर घूमता नहीं। सबसे संभावित ख़राबी किसमें है?',
        },
        options: {
          en: ['The blades', 'The capacitor', 'The canopy', 'The downrod'],
          hi: ['पंखुड़ियाँ', 'कैपेसिटर', 'कैनोपी', 'डाउनरोड'],
        },
        answer: 1,
      },
    },
    {
      id: 'blades',
      shape: 'fan_blades',
      order: 6,
      name: { en: 'Blades', hi: 'पंखुड़ियाँ' },
      color: '#7cc4ff',
      roughness: 0.3,
      metalness: 0.15,
      position: [0, 0.2, 0],
      explodeOffset: [0, -0.78, 0],
      spinAxis: 'y',
      what: {
        en: 'Three tilted wings bolted to the rotor. The tilt is called the pitch.',
        hi: 'रोटर पर कसी तीन तिरछी पंखुड़ियाँ। इस तिरछेपन को पिच कहते हैं।',
      },
      why: {
        en: 'The pitch is what turns going-round into blowing-down. A flat, untilted blade would spin fast and move almost no air.',
        hi: 'यही तिरछापन घूमने को नीचे की हवा में बदलता है। सीधी, बिना तिरछी पंखुड़ी तेज़ घूमेगी पर हवा नहीं देगी।',
      },
      physics: {
        en: "Newton's 3rd law: each blade pushes a sheet of air downward, and the air pushes back up on the blade with an equal and opposite force.",
        hi: 'न्यूटन का तीसरा नियम: हर पंखुड़ी हवा को नीचे धकेलती है, और हवा उतने ही बल से पंखुड़ी को ऊपर धकेलती है।',
      },
      ifMissing: {
        en: 'The motor spins happily, but no air moves at all.',
        hi: 'मोटर आराम से घूमेगी, लेकिन हवा ज़रा भी नहीं चलेगी।',
      },
      quiz: {
        q: {
          en: 'Which law best explains how tilted blades move air?',
          hi: 'तिरछी पंखुड़ियाँ हवा कैसे चलाती हैं, यह कौन सा नियम बताता है?',
        },
        options: {
          en: ["Ohm's law", "Snell's law", "Newton's 3rd law", "Boyle's law"],
          hi: ['ओम का नियम', 'स्नेल का नियम', 'न्यूटन का तीसरा नियम', 'बॉयल का नियम'],
        },
        answer: 2,
      },
    },
  ],
}
