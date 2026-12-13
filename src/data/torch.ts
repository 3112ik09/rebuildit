import type { ObjectDef } from '../types'

/**
 * Torch (flashlight), stood upright so it frames well in portrait and the
 * beam shines up into the dark. The outer casing is always present, like
 * scenery: the five parts go inside it.
 * Rebuild order: spring -> batteries -> switch -> bulb -> reflector.
 */
export const TORCH: ObjectDef = {
  id: 'torch',
  name: { en: 'Torch', hi: 'टॉर्च' },
  blurb: {
    en: 'The simplest complete circuit you can hold',
    hi: 'सबसे सरल पूरा परिपथ, जो हाथ में पकड़ा जा सके',
  },
  icon: '🔦',
  concepts: {
    en: ['Closed circuits', 'Cells in series', 'Heating effect of current', 'Reflection'],
    hi: ['बंद परिपथ', 'श्रेणी में सेल', 'धारा का ऊष्मीय प्रभाव', 'परावर्तन'],
  },
  finale: { en: 'Torch rebuilt!', hi: 'टॉर्च तैयार!' },
  effect: 'beam',
  cycle: {
    steps: [
      {
        part: 'switch',
        viz: {
          kind: 'current',
          path: [[0.26, -0.5, 0], [0.26, -0.18, 0], [0.26, 0.35, 0]],
        },
        text: {
          en: 'You slide the switch. Until this moment there was a gap in the circuit, and a gap means no current anywhere in the loop.',
          hi: 'आप स्विच सरकाते हैं। अब तक सर्किट में एक खाली जगह थी, और खाली जगह का मतलब पूरे लूप में कोई करंट नहीं।',
        },
      },
      {
        part: 'batteries',
        viz: {
          kind: 'current',
          path: [[0, -0.85, 0], [0, -0.4, 0], [0, 0.1, 0], [0, 0.6, 0]],
        },
        text: {
          en: 'Now the loop is closed. Two cells stacked in series add their voltages, so three volts push current around the whole circuit at once.',
          hi: 'अब लूप पूरा हो गया। श्रेणी में लगे दो सेल अपने वोल्टेज जोड़ देते हैं, तो तीन वोल्ट पूरे सर्किट में एक साथ करंट दौड़ाते हैं।',
        },
      },
      {
        part: 'spring',
        viz: { kind: 'force', arrows: [{ at: [0, -0.95, 0], dir: [0, 1, 0] }] },
        text: {
          en: 'The spring is doing quiet work: it keeps the cells squeezed against the contacts, so the circuit stays closed even while the torch is shaken.',
          hi: 'स्प्रिंग चुपचाप काम कर रही है: यह सेलों को संपर्कों से दबाकर रखती है, जिससे टॉर्च हिलने पर भी सर्किट जुड़ा रहता है।',
        },
      },
      {
        part: 'bulb',
        viz: { kind: 'field', at: [0, 0.78, 0], radius: 0.3, color: '#ffd890' },
        text: {
          en: 'The filament is thin, so its resistance is high. Current through resistance gives off heat at a rate of I squared R, and at 2000 degrees the filament glows white.',
          hi: 'फिलामेंट पतला है, इसलिए उसका प्रतिरोध ज़्यादा है। प्रतिरोध से गुज़रता करंट I²R की दर से गर्मी देता है, और 2000 डिग्री पर फिलामेंट सफ़ेद चमकने लगता है।',
        },
      },
      {
        part: 'reflector',
        viz: {
          kind: 'force',
          arrows: [
            { at: [-0.22, 0.6, 0], dir: [-0.25, 1, 0], color: '#ffd890' },
            { at: [0.22, 0.6, 0], dir: [0.25, 1, 0], color: '#ffd890' },
          ],
        },
        text: {
          en: 'The filament throws light every way at once. The curved mirror catches the half heading backwards and turns it into a beam pointing forward.',
          hi: 'फिलामेंट हर दिशा में रोशनी फेंकता है। मुड़ा हुआ दर्पण पीछे जाती आधी रोशनी पकड़कर उसे आगे की ओर किरण बना देता है।',
        },
      },
    ],
  },
  layout: {
    offset: [0, -0.1, 0],
    trayY: -1.15,
    trayZ: 0.8,
    trayHalfWidth: 0.88,
    explore: { dist: 4.3, y: 0.0, theta: 0.3, phi: 1.3 },
    tear: { dist: 6.2, y: 0.1, theta: 0.25, phi: 1.3 },
    rebuild: { dist: 6.3, y: -0.1, theta: 0, phi: 1.3 },
    done: { dist: 5.6, y: -0.85, theta: 0.3, phi: 1.4 },
  },
  parts: [
    {
      id: 'spring',
      shape: 'torch_spring',
      order: 1,
      name: { en: 'Spring contact', hi: 'स्प्रिंग संपर्क' },
      color: '#9aa4b2',
      metalness: 0.8,
      roughness: 0.3,
      position: [0, -0.88, 0],
      explodeOffset: [-0.15, -0.8, 0.1],
      what: {
        en: 'A coiled metal spring in the base, pressing up against the bottom cell.',
        hi: 'तली में लगा धातु का कुंडलीदार स्प्रिंग, जो नीचे वाले सेल को ऊपर की ओर दबाता है।',
      },
      why: {
        en: 'It keeps the cells pushed tight against each other and against the bulb contact. Shake a torch with a weak spring and it flickers, because the circuit keeps breaking.',
        hi: 'यह सेलों को आपस में और बल्ब के संपर्क से कसकर दबाए रखता है। कमज़ोर स्प्रिंग वाली टॉर्च हिलाने पर टिमटिमाती है, क्योंकि परिपथ बार-बार टूटता है।',
      },
      physics: {
        en: 'A compressed spring pushes back with a force proportional to how far it is squashed (Hooke’s law). That steady push is what holds the circuit closed.',
        hi: 'दबा हुआ स्प्रिंग उतने ही बल से वापस धकेलता है जितना वह दबाया गया है (हुक का नियम)। यही लगातार दबाव परिपथ को जुड़ा रखता है।',
      },
      ifMissing: {
        en: 'The cells rattle loose and the circuit keeps breaking. The light flickers or never comes on.',
        hi: 'सेल ढीले होकर खड़कते हैं और परिपथ टूटता रहता है। रोशनी टिमटिमाती है या जलती ही नहीं।',
      },
      quiz: {
        q: {
          en: 'What is the spring at the bottom of a torch really for?',
          hi: 'टॉर्च की तली में लगा स्प्रिंग असल में किसलिए होता है?',
        },
        options: {
          en: [
            'To store electricity',
            'To hold the cells pressed together so the circuit stays closed',
            'To cool the cells down',
            'To make the torch lighter',
          ],
          hi: [
            'बिजली जमा करने के लिए',
            'सेलों को दबाए रखने के लिए, ताकि परिपथ जुड़ा रहे',
            'सेलों को ठंडा रखने के लिए',
            'टॉर्च को हल्का बनाने के लिए',
          ],
        },
        answer: 1,
      },
    },
    {
      id: 'batteries',
      shape: 'torch_batteries',
      order: 2,
      name: { en: 'Cells', hi: 'सेल (बैटरी)' },
      color: '#5ee6b0',
      roughness: 0.45,
      metalness: 0.3,
      position: [0, -0.12, 0],
      explodeOffset: [-0.9, 0.15, 0.15],
      what: {
        en: 'Two dry cells stacked end to end, the + end of one touching the − end of the next.',
        hi: 'दो शुष्क सेल एक के ऊपर एक, एक का + सिरा दूसरे के − सिरे से सटा हुआ।',
      },
      why: {
        en: 'One 1.5 V cell is too weak for a bright bulb. Stacked in series their voltages add, so two give 3 V. Put one in backwards and you get 0 V: the torch stays dark.',
        hi: 'एक 1.5 V का सेल तेज़ रोशनी के लिए कमज़ोर है। श्रेणी में जोड़ने पर वोल्टता जुड़ती है, तो दो सेल 3 V देते हैं। एक सेल उल्टा लगा दें तो 0 V मिलता है और टॉर्च नहीं जलती।',
      },
      physics: {
        en: 'A cell turns chemical energy into electrical energy. In series the voltages add: 1.5 V + 1.5 V = 3 V, which is what pushes current around the loop.',
        hi: 'सेल रासायनिक ऊर्जा को विद्युत ऊर्जा में बदलता है। श्रेणी में वोल्टता जुड़ती है: 1.5 V + 1.5 V = 3 V, और यही धारा को परिपथ में धकेलता है।',
      },
      ifMissing: {
        en: 'No source of energy at all. Nothing in the torch can do anything.',
        hi: 'ऊर्जा का कोई स्रोत ही नहीं। टॉर्च में कुछ भी काम नहीं करेगा।',
      },
      quiz: {
        q: {
          en: 'Two 1.5 V cells are placed in series in a torch. What is the total voltage?',
          hi: 'टॉर्च में 1.5 V के दो सेल श्रेणी में लगे हैं। कुल वोल्टता कितनी होगी?',
        },
        options: {
          en: ['0.75 V', '1.5 V', '3 V', '4.5 V'],
          hi: ['0.75 V', '1.5 V', '3 V', '4.5 V'],
        },
        answer: 2,
      },
    },
    {
      id: 'switch',
      shape: 'torch_switch',
      order: 3,
      name: { en: 'Switch', hi: 'स्विच' },
      color: '#ffb547',
      roughness: 0.5,
      metalness: 0.1,
      position: [0.26, -0.18, 0],
      explodeOffset: [0.95, -0.1, 0.35],
      what: {
        en: 'A sliding contact on the side that joins or separates two metal strips.',
        hi: 'किनारे पर लगा खिसकने वाला संपर्क, जो दो धातु पट्टियों को जोड़ता या अलग करता है।',
      },
      why: {
        en: 'It is the only part you actually operate. Everything else is always connected; the switch decides whether the loop is complete.',
        hi: 'यही एकमात्र भाग है जिसे आप चलाते हैं। बाकी सब हमेशा जुड़ा रहता है; स्विच तय करता है कि परिपथ पूरा है या नहीं।',
      },
      physics: {
        en: 'Current only flows around a closed loop. Open the switch and you create a gap; air is an insulator, so the current stops everywhere in the circuit at once.',
        hi: 'धारा केवल बंद परिपथ में बहती है। स्विच खोलने पर एक खाली जगह बन जाती है; हवा कुचालक है, इसलिए पूरे परिपथ में धारा एक साथ रुक जाती है।',
      },
      ifMissing: {
        en: 'The torch would glow permanently until the cells died. No way to turn it off.',
        hi: 'टॉर्च तब तक जलती रहेगी जब तक सेल ख़त्म न हो जाएँ। बंद करने का कोई तरीक़ा नहीं।',
      },
      quiz: {
        q: {
          en: 'Why does opening the switch stop the bulb glowing?',
          hi: 'स्विच खोलने पर बल्ब जलना क्यों बंद हो जाता है?',
        },
        options: {
          en: [
            'It breaks the loop, so no current can flow',
            'It uses up the voltage',
            'It cools the filament down',
            'It blocks the light, not the current',
          ],
          hi: [
            'परिपथ टूट जाता है, इसलिए धारा नहीं बह सकती',
            'यह वोल्टता ख़त्म कर देता है',
            'यह फ़िलामेंट को ठंडा कर देता है',
            'यह धारा नहीं, रोशनी रोकता है',
          ],
        },
        answer: 0,
      },
    },
    {
      id: 'bulb',
      shape: 'torch_bulb',
      order: 4,
      name: { en: 'Bulb', hi: 'बल्ब' },
      color: '#fff3c4',
      roughness: 0.15,
      metalness: 0.1,
      glows: true,
      position: [0, 0.78, 0],
      explodeOffset: [0.25, 0.95, 0.2],
      what: {
        en: 'A glass bulb holding a very thin coiled wire called the filament.',
        hi: 'काँच का बल्ब, जिसमें फ़िलामेंट नाम का बहुत पतला कुंडलीदार तार होता है।',
      },
      why: {
        en: 'This is where electrical energy finally becomes light. The filament is deliberately thin so it has high resistance and heats up fast.',
        hi: 'यहीं विद्युत ऊर्जा अंततः प्रकाश बनती है। फ़िलामेंट जानबूझकर पतला रखा जाता है ताकि उसका प्रतिरोध अधिक हो और वह जल्दी गर्म हो।',
      },
      physics: {
        en: 'The heating effect of current: a current I through resistance R gives off heat at a rate I²R. The filament gets so hot, past 2000 °C, that it glows white.',
        hi: 'धारा का ऊष्मीय प्रभाव: प्रतिरोध R से धारा I बहने पर I²R की दर से ऊष्मा निकलती है। फ़िलामेंट 2000 °C से भी अधिक गर्म होकर सफ़ेद चमकने लगता है।',
      },
      ifMissing: {
        en: 'The circuit is broken at the top. Current flows nowhere and there is nothing to give light anyway.',
        hi: 'ऊपर से परिपथ टूटा रहेगा। धारा कहीं नहीं बहेगी, और रोशनी देने वाला कुछ है ही नहीं।',
      },
      quiz: {
        q: {
          en: 'Why does the thin filament glow while the thick wires stay cool?',
          hi: 'पतला फ़िलामेंट चमकता है पर मोटे तार ठंडे रहते हैं, ऐसा क्यों?',
        },
        options: {
          en: [
            'The filament is closer to the glass',
            'Thin wire has a much higher resistance, so it heats far more',
            'Only the filament carries current',
            'The thick wires are made of plastic',
          ],
          hi: [
            'फ़िलामेंट काँच के पास होता है',
            'पतले तार का प्रतिरोध बहुत अधिक होता है, इसलिए वह कहीं ज़्यादा गर्म होता है',
            'धारा केवल फ़िलामेंट में बहती है',
            'मोटे तार प्लास्टिक के बने होते हैं',
          ],
        },
        answer: 1,
      },
    },
    {
      id: 'reflector',
      shape: 'torch_reflector',
      order: 5,
      name: { en: 'Reflector', hi: 'परावर्तक' },
      color: '#f2f5fa',
      roughness: 0.26,
      metalness: 0.5,
      position: [0, 0.62, 0],
      explodeOffset: [0, 1.0, 0],
      what: {
        en: 'A polished curved cup sitting behind the bulb, shaped like a parabola.',
        hi: 'बल्ब के पीछे लगा चमकदार घुमावदार कटोरा, जिसका आकार परवलय जैसा होता है।',
      },
      why: {
        en: 'A bare bulb throws light in every direction, including backwards and sideways, which is wasted. The reflector catches that light and sends it forward.',
        hi: 'खुला बल्ब हर दिशा में रोशनी फेंकता है, पीछे और बग़ल में भी, जो बेकार जाती है। परावर्तक उस रोशनी को पकड़कर आगे भेजता है।',
      },
      physics: {
        en: 'Reflection from a curved mirror. Put the bulb at the focus of a parabola and every ray bounces off parallel to the axis, which is what makes a long straight beam instead of a glow.',
        hi: 'घुमावदार दर्पण से परावर्तन। बल्ब को परवलय के फोकस पर रखें तो हर किरण अक्ष के समांतर परावर्तित होती है, और इसी से फैली रोशनी की जगह लंबी सीधी किरण पुंज बनती है।',
      },
      ifMissing: {
        en: 'The bulb still lights, but it glows in all directions instead of throwing a beam. Useless for seeing far.',
        hi: 'बल्ब जलेगा तो सही, पर किरण पुंज की जगह हर दिशा में रोशनी बिखेरेगा। दूर देखने के काम का नहीं।',
      },
      quiz: {
        q: {
          en: 'Where must the bulb sit for the reflector to make a straight beam?',
          hi: 'परावर्तक से सीधी किरण पुंज बनाने के लिए बल्ब कहाँ होना चाहिए?',
        },
        options: {
          en: [
            'Touching the back of the cup',
            'At the focus of the parabola',
            'Outside the cup entirely',
            'Anywhere, it makes no difference',
          ],
          hi: [
            'कटोरे की पिछली सतह से सटा हुआ',
            'परवलय के फोकस पर',
            'कटोरे से पूरी तरह बाहर',
            'कहीं भी, इससे कोई फ़र्क़ नहीं पड़ता',
          ],
        },
        answer: 1,
      },
    },
  ],
}
