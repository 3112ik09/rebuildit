import type { ObjectDef } from '../types'

/**
 * Electric bell, mounted on a wooden backboard (scenery, always present).
 * The teaching point is the make-and-break circuit: the bell switches
 * itself off every time it rings, which is why it rings repeatedly.
 * Rebuild order: electromagnet -> armature -> hammer -> contact screw -> gong.
 */
export const ELECTRIC_BELL: ObjectDef = {
  id: 'electric_bell',
  name: { en: 'Electric Bell', hi: 'बिजली की घंटी' },
  blurb: {
    en: 'A circuit that switches itself off, over and over',
    hi: 'एक परिपथ जो खुद को बार-बार बंद करता है',
  },
  icon: '🔔',
  concepts: {
    en: ['Electromagnets', 'Soft iron cores', 'Make-and-break circuit', 'Elasticity'],
    hi: ['विद्युतचुंबक', 'नरम लोहे की क्रोड', 'मेक-एंड-ब्रेक परिपथ', 'प्रत्यास्थता'],
  },
  finale: { en: 'Bell rebuilt!', hi: 'घंटी तैयार!' },
  effect: 'ring',
  cycle: {
    steps: [
      {
        part: 'contact',
        viz: {
          kind: 'current',
          path: [[-0.55, 0.52, 0.2], [-0.16, 0.52, 0.2], [0, 0.25, 0.08], [0, -0.05, 0]],
        },
        text: {
          en: 'The push button is down, and current runs in through the contact screw. Watch this screw: the whole trick of the bell happens here.',
          hi: 'बटन दबा है, और करंट संपर्क पेंच से होकर अंदर आता है। इस पेंच पर नज़र रखें: घंटी का पूरा खेल यहीं होता है।',
        },
      },
      {
        part: 'electromagnet',
        viz: { kind: 'field', at: [0, -0.05, 0], radius: 0.5 },
        text: {
          en: 'Current through the coil turns the soft iron core into a magnet, and because the iron is soft it magnetises the instant the current arrives.',
          hi: 'कुंडली से गुज़रता करंट नरम लोहे के कोर को चुंबक बना देता है, और नरम लोहा होने से वह करंट आते ही चुंबक बन जाता है।',
        },
      },
      {
        part: 'armature',
        viz: { kind: 'force', arrows: [{ at: [0, 0.62, 0.34], dir: [0, -0.5, -1] }] },
        text: {
          en: 'The magnet pulls the iron armature across towards it, bending the springy strip it is mounted on.',
          hi: 'चुंबक लोहे के आर्मेचर को अपनी ओर खींच लेता है, और जिस लचीली पत्ती पर वह लगा है वह मुड़ जाती है।',
        },
      },
      {
        part: 'hammer',
        viz: { kind: 'force', arrows: [{ at: [0, 1.06, 0.3], dir: [0, 0.35, -1] }] },
        text: {
          en: 'The hammer rides on the end of the armature, so it swings across too and strikes the gong.',
          hi: 'हथौड़ा आर्मेचर के सिरे पर लगा है, इसलिए वह भी साथ घूमकर घंटे पर चोट करता है।',
        },
      },
      {
        part: 'contact',
        viz: {
          kind: 'current',
          broken: true,
          color: '#ff9f6b',
          path: [[-0.55, 0.52, 0.2], [-0.16, 0.52, 0.2], [0, 0.25, 0.08], [0, -0.05, 0]],
        },
        text: {
          en: 'But moving the armature has just dragged it off the contact screw. The circuit is broken by the very movement the current caused.',
          hi: 'लेकिन आर्मेचर के हिलने से वह संपर्क पेंच से हट गया। जिस हरकत को करंट ने पैदा किया, उसी ने सर्किट तोड़ दिया।',
        },
      },
      {
        part: 'electromagnet',
        viz: { kind: 'force', arrows: [{ at: [0, 0.62, 0.34], dir: [0, 0.35, 1], color: '#5ee6b0' }] },
        text: {
          en: 'No current, so no magnet. The spring snaps the armature back onto the screw, which closes the circuit again, and the whole cycle repeats many times a second.',
          hi: 'करंट नहीं, तो चुंबक नहीं। स्प्रिंग आर्मेचर को पेंच पर वापस खींचती है, सर्किट फिर जुड़ जाता है, और यह पूरा चक्र सेकंड में कई बार दोहराता है।',
        },
      },
    ],
  },
  layout: {
    offset: [0, -0.45, 0],
    trayY: -0.78,
    trayZ: 0.8,
    trayHalfWidth: 0.9,
    explore: { dist: 5.0, y: 0.38, theta: 0.26, phi: 1.26 },
    tear: { dist: 6.6, y: 0.35, theta: 0.22, phi: 1.28 },
    rebuild: { dist: 6.5, y: 0.15, theta: 0, phi: 1.28 },
    done: { dist: 6.1, y: -0.8, theta: 0.28, phi: 1.38 },
  },
  parts: [
    {
      id: 'electromagnet',
      shape: 'bell_electromagnet',
      order: 1,
      name: { en: 'Electromagnet', hi: 'विद्युतचुंबक' },
      color: '#c8743a',
      roughness: 0.45,
      metalness: 0.55,
      position: [0, -0.05, 0],
      explodeOffset: [0, -0.85, 0.1],
      what: {
        en: 'Two coils of insulated copper wire wound on a U-shaped soft iron core.',
        hi: 'U आकार की नरम लोहे की क्रोड पर लिपटी, ताँबे के विद्युतरोधी तार की दो कुंडलियाँ।',
      },
      why: {
        en: 'It is the muscle of the bell. Current on, it grabs the iron armature; current off, it lets go instantly. A permanent magnet could never let go, so the bell would strike once and stop.',
        hi: 'यही घंटी की ताक़त है। धारा चालू होते ही यह लोहे की आर्मेचर को खींच लेता है; धारा बंद होते ही तुरंत छोड़ देता है। स्थायी चुंबक कभी नहीं छोड़ता, इसलिए घंटी एक बार बजकर रुक जाती।',
      },
      physics: {
        en: 'Current through a coil makes a magnetic field, and an iron core concentrates it enormously. Soft iron is used because it loses its magnetism the moment the current stops.',
        hi: 'कुंडली में धारा चुंबकीय क्षेत्र बनाती है, और लोहे की क्रोड उसे बहुत अधिक केंद्रित कर देती है। नरम लोहा इसलिए लेते हैं क्योंकि धारा रुकते ही वह अपना चुंबकत्व खो देता है।',
      },
      ifMissing: {
        en: 'Nothing pulls the armature. The bell is silent however long you press.',
        hi: 'आर्मेचर को खींचने वाला कुछ नहीं। कितना भी दबाएँ, घंटी चुप रहेगी।',
      },
      quiz: {
        q: {
          en: 'Why is the core made of soft iron and not steel?',
          hi: 'क्रोड नरम लोहे की क्यों बनाई जाती है, स्टील की क्यों नहीं?',
        },
        options: {
          en: [
            'Soft iron is cheaper to buy',
            'Soft iron loses its magnetism the instant the current stops',
            'Steel cannot be magnetised at all',
            'Soft iron conducts electricity better',
          ],
          hi: [
            'नरम लोहा सस्ता मिलता है',
            'धारा रुकते ही नरम लोहा अपना चुंबकत्व खो देता है',
            'स्टील चुंबकित हो ही नहीं सकता',
            'नरम लोहा बिजली बेहतर चलाता है',
          ],
        },
        answer: 1,
      },
    },
    {
      id: 'armature',
      shape: 'bell_armature',
      order: 2,
      name: { en: 'Armature', hi: 'आर्मेचर' },
      color: '#9aa4b2',
      roughness: 0.3,
      metalness: 0.75,
      vibrates: true,
      position: [0, 0.5, 0.2],
      explodeOffset: [0.85, 0.2, 0.35],
      what: {
        en: 'A flat iron strip held on a springy arm, hanging just in front of the electromagnet.',
        hi: 'लचीली भुजा पर टिकी लोहे की चपटी पट्टी, जो विद्युतचुंबक के ठीक सामने लटकी रहती है।',
      },
      why: {
        en: 'It is the moving piece that carries the hammer. Its springiness is not an accident: the spring is what pulls it back once the magnet releases it.',
        hi: 'यही चलने वाला भाग है जो हथौड़े को ले जाता है। इसका लचीलापन संयोग नहीं है: चुंबक के छोड़ते ही स्प्रिंग ही इसे वापस खींचती है।',
      },
      physics: {
        en: 'Two forces take turns. The magnet pulls it in; the elastic restoring force of the bent spring pushes it back. That tug of war is the vibration you hear as ringing.',
        hi: 'दो बल बारी-बारी काम करते हैं। चुंबक इसे खींचता है; मुड़ी हुई स्प्रिंग का प्रत्यानयन बल इसे वापस धकेलता है। यही रस्साकशी वह कंपन है जिसे हम घंटी की आवाज़ के रूप में सुनते हैं।',
      },
      ifMissing: {
        en: 'The magnet has nothing to attract, and the hammer has nothing to ride on.',
        hi: 'चुंबक के पास खींचने को कुछ नहीं, और हथौड़े के पास टिकने को कुछ नहीं।',
      },
      quiz: {
        q: {
          en: 'What pulls the armature back after the electromagnet releases it?',
          hi: 'विद्युतचुंबक के छोड़ने के बाद आर्मेचर को वापस कौन खींचता है?',
        },
        options: {
          en: [
            'Gravity',
            'The gong pushes it away',
            'The springy arm it is mounted on',
            'The current reverses direction',
          ],
          hi: [
            'गुरुत्वाकर्षण',
            'घंटा उसे धकेल देता है',
            'जिस लचीली भुजा पर वह लगी है, वही',
            'धारा की दिशा उलट जाती है',
          ],
        },
        answer: 2,
      },
    },
    {
      id: 'hammer',
      shape: 'bell_hammer',
      order: 3,
      name: { en: 'Hammer', hi: 'हथौड़ा' },
      color: '#ffb547',
      roughness: 0.4,
      metalness: 0.4,
      vibrates: true,
      position: [0, 1.0, 0.2],
      explodeOffset: [0.8, 0.75, 0.3],
      what: {
        en: 'A small metal knob on the free end of the armature, sitting a hair away from the gong.',
        hi: 'आर्मेचर के खुले सिरे पर लगी छोटी धातु की गाँठ, जो घंटे से बाल भर की दूरी पर रहती है।',
      },
      why: {
        en: 'It turns a tiny movement into a loud sound. It must rest just short of the gong: touching it would damp the gong, and too far away means it never reaches.',
        hi: 'यह छोटी सी गति को तेज़ आवाज़ में बदल देता है। इसे घंटे से ज़रा पहले रुकना चाहिए: छूने पर घंटे की गूँज दब जाएगी, और बहुत दूर हो तो पहुँचेगा ही नहीं।',
      },
      physics: {
        en: 'The strike transfers energy to the gong and sets it vibrating. Those vibrations push the surrounding air into compressions and rarefactions, which travel to your ear as sound.',
        hi: 'चोट से ऊर्जा घंटे में जाती है और वह कंपन करने लगता है। ये कंपन आसपास की हवा में संपीडन और विरलन बनाते हैं, जो ध्वनि के रूप में आपके कान तक पहुँचते हैं।',
      },
      ifMissing: {
        en: 'The armature still buzzes back and forth, but nothing strikes the gong. You hear a faint hum, not a ring.',
        hi: 'आर्मेचर आगे-पीछे काँपता रहेगा, पर घंटे पर कोई चोट नहीं पड़ेगी। घंटी की जगह हल्की भनभनाहट सुनाई देगी।',
      },
      quiz: {
        q: {
          en: 'Why does the hammer rest just short of the gong rather than against it?',
          hi: 'हथौड़ा घंटे से सटकर नहीं, ज़रा पहले क्यों रुकता है?',
        },
        options: {
          en: [
            'Resting against it would damp the gong and kill the sound',
            'To stop the hammer rusting',
            'So the gong stays cooler',
            'It makes no difference where it rests',
          ],
          hi: [
            'सटा रहने पर घंटे की गूँज दब जाएगी और आवाज़ ख़त्म हो जाएगी',
            'ताकि हथौड़े में जंग न लगे',
            'ताकि घंटा ठंडा रहे',
            'वह कहाँ रुकता है, इससे कोई फ़र्क़ नहीं',
          ],
        },
        answer: 0,
      },
    },
    {
      id: 'contact',
      shape: 'bell_contact',
      order: 4,
      name: { en: 'Contact screw', hi: 'संपर्क पेंच' },
      color: '#5ee6b0',
      roughness: 0.3,
      metalness: 0.8,
      position: [-0.16, 0.52, 0.2],
      explodeOffset: [-0.95, 0.2, 0.35],
      what: {
        en: 'A screw whose tip just touches the armature while the bell is at rest.',
        hi: 'एक पेंच, जिसकी नोक घंटी के शांत रहने पर आर्मेचर को बस छूती रहती है।',
      },
      why: {
        en: 'This tiny touch is the whole trick. It completes the circuit, so the magnet switches on, so the armature is pulled away, which breaks this very contact and switches the magnet off again.',
        hi: 'यही छोटा सा स्पर्श पूरी चतुराई है। इससे परिपथ पूरा होता है, चुंबक चालू होता है, आर्मेचर खिंच जाती है, और इसी से यह संपर्क टूटकर चुंबक फिर बंद हो जाता है।',
      },
      physics: {
        en: 'A make-and-break circuit: the moving armature is its own switch. The loop keeps closing and opening on its own, dozens of times a second, which is why one press gives a continuous ring.',
        hi: 'मेक-एंड-ब्रेक परिपथ: चलती हुई आर्मेचर खुद ही स्विच है। परिपथ अपने आप सेकंड में दर्जनों बार जुड़ता और टूटता रहता है, इसीलिए एक बार दबाने से लगातार घंटी बजती है।',
      },
      ifMissing: {
        en: 'The circuit never closes, so the magnet never switches on. Press all you like: silence.',
        hi: 'परिपथ कभी पूरा नहीं होगा, इसलिए चुंबक कभी चालू नहीं होगा। जितना चाहे दबाइए: सन्नाटा।',
      },
      quiz: {
        q: {
          en: 'Why does one press of the button give a continuous ring, not a single strike?',
          hi: 'बटन एक बार दबाने से एक ही चोट नहीं, लगातार घंटी क्यों बजती है?',
        },
        options: {
          en: [
            'The button sends repeated pulses of current',
            'The gong keeps echoing on its own',
            'The moving armature breaks and remakes the circuit over and over',
            'The battery voltage rises and falls',
          ],
          hi: [
            'बटन बार-बार धारा के स्पंद भेजता है',
            'घंटा अपने आप गूँजता रहता है',
            'चलती आर्मेचर परिपथ को बार-बार तोड़ती और जोड़ती रहती है',
            'बैटरी की वोल्टता घटती-बढ़ती रहती है',
          ],
        },
        answer: 2,
      },
    },
    {
      id: 'gong',
      shape: 'bell_gong',
      order: 5,
      name: { en: 'Gong', hi: 'घंटा' },
      color: '#e8c468',
      roughness: 0.22,
      metalness: 0.9,
      vibrates: true,
      position: [0, 1.4, 0.12],
      explodeOffset: [0, 0.8, 0.2],
      what: {
        en: 'A metal dome, usually brass, mounted above the hammer.',
        hi: 'हथौड़े के ऊपर लगा धातु का गुंबद, आमतौर पर पीतल का।',
      },
      why: {
        en: 'It is the loudspeaker of the bell. A struck lump of metal barely sounds; a thin curved dome rings because its whole surface can vibrate and push a lot of air.',
        hi: 'यही घंटी का लाउडस्पीकर है। धातु के ठोस टुकड़े पर चोट से आवाज़ नहीं आती; पतला घुमावदार गुंबद इसलिए गूँजता है क्योंकि उसकी पूरी सतह काँप कर बहुत सी हवा धकेल सकती है।',
      },
      physics: {
        en: 'The dome has natural frequencies it likes to vibrate at. The strike excites those, and because the dome is stiff and springy it keeps ringing after the hammer has left.',
        hi: 'गुंबद की कुछ प्राकृतिक आवृत्तियाँ होती हैं जिन पर वह कंपन करना पसंद करता है। चोट उन्हें जगाती है, और कठोर व लचीला होने के कारण हथौड़े के हटने के बाद भी वह गूँजता रहता है।',
      },
      ifMissing: {
        en: 'The hammer swings through empty air. You get a mechanical clatter, but no bell sound.',
        hi: 'हथौड़ा खाली हवा में घूमेगा। मशीनी खटखट सुनाई देगी, घंटी की आवाज़ नहीं।',
      },
      quiz: {
        q: {
          en: 'Why is the gong a thin curved dome rather than a solid block of metal?',
          hi: 'घंटा धातु के ठोस टुकड़े की जगह पतला घुमावदार गुंबद क्यों होता है?',
        },
        options: {
          en: [
            'A solid block would be too expensive',
            'A thin dome can vibrate freely and push much more air',
            'A dome reflects light better',
            'A solid block would melt',
          ],
          hi: [
            'ठोस टुकड़ा बहुत महँगा पड़ता',
            'पतला गुंबद स्वतंत्र रूप से कंप सकता है और कहीं ज़्यादा हवा धकेलता है',
            'गुंबद रोशनी बेहतर परावर्तित करता है',
            'ठोस टुकड़ा पिघल जाता',
          ],
        },
        answer: 1,
      },
    },
  ],
}
