import type { ObjectDef } from '../types'

/**
 * DC motor, the NCERT Class 10 diagram made solid. The armature spins about
 * the X axis, with the field magnets either side of it and the split-ring
 * commutator on the left-hand end of the shaft.
 * Rebuild order: magnets -> armature coil -> commutator -> brushes -> battery.
 */
export const DC_MOTOR: ObjectDef = {
  id: 'dc_motor',
  name: { en: 'DC Motor', hi: 'डीसी मोटर' },
  blurb: {
    en: 'How electricity is turned into spin',
    hi: 'बिजली घूर्णन में कैसे बदलती है',
  },
  icon: '⚙️',
  concepts: {
    en: ['Magnetic field', 'Force on a current', "Fleming's left-hand rule", 'Split-ring commutator'],
    hi: ['चुंबकीय क्षेत्र', 'धारा पर बल', 'फ़्लेमिंग का वाम-हस्त नियम', 'विभक्त वलय दिक्परिवर्तक'],
  },
  finale: { en: 'Motor rebuilt!', hi: 'मोटर तैयार!' },
  effect: 'sparks',
  cycle: {
    steps: [
      {
        part: 'battery',
        viz: {
          kind: 'current',
          path: [[0, -0.85, 0], [-0.52, -0.72, 0], [-0.52, -0.3, 0]],
        },
        text: {
          en: 'The battery sets up a steady current in one direction and sends it towards the brushes.',
          hi: 'बैटरी एक ही दिशा में स्थिर करंट बनाती है और उसे ब्रशों की ओर भेजती है।',
        },
      },
      {
        part: 'brushes',
        viz: {
          kind: 'current',
          path: [[-0.52, -0.3, 0], [-0.52, -0.05, 0], [-0.3, 0, 0], [0, 0, 0.25]],
        },
        text: {
          en: 'The carbon brushes press against the spinning commutator. They are the handover point: current gets into a turning coil without any wire having to twist.',
          hi: 'कार्बन ब्रश घूमते कम्यूटेटर से दबकर टिके रहते हैं। यही सौंपने की जगह है: घूमती कुंडली में करंट पहुँच जाता है और कोई तार मुड़ता नहीं।',
        },
      },
      {
        part: 'magnets',
        viz: {
          kind: 'force',
          arrows: [
            { at: [-0.2, 0.5, 0], dir: [0, -1, 0], color: '#ffb547' },
            { at: [0.2, 0.5, 0], dir: [0, -1, 0], color: '#ffb547' },
          ],
        },
        text: {
          en: 'The coil is sitting in the field between north and south. A current-carrying wire in a magnetic field feels a sideways force, and Fleming\'s left hand rule gives its direction.',
          hi: 'कुंडली उत्तर और दक्षिण ध्रुव के बीच क्षेत्र में है। चुंबकीय क्षेत्र में करंट वाले तार पर बग़ल में बल लगता है, और फ्लेमिंग का बायाँ हाथ नियम उसकी दिशा बताता है।',
        },
      },
      {
        part: 'coil',
        viz: {
          kind: 'force',
          arrows: [
            { at: [0, 0.1, 0.42], dir: [0, 1, 0], color: '#5ee6b0' },
            { at: [0, -0.1, -0.42], dir: [0, -1, 0], color: '#5ee6b0' },
          ],
        },
        text: {
          en: 'Current runs one way along the top of the coil and the other way along the bottom, so one side is pushed up while the other is pushed down. The coil turns.',
          hi: 'कुंडली के ऊपरी हिस्से में करंट एक दिशा में और नीचे उलटी दिशा में बहता है, तो एक तरफ़ ऊपर और दूसरी तरफ़ नीचे धकेली जाती है। कुंडली घूम जाती है।',
        },
      },
      {
        part: 'commutator',
        viz: { kind: 'spin', at: [-0.2, 0, 0], axis: 'x', radius: 0.6 },
        text: {
          en: 'Half a turn later the push would reverse and stall the motor. The split ring swaps which half of the coil touches which brush at exactly that moment, so the turning carries on one way.',
          hi: 'आधा चक्कर बाद बल उलट जाता और मोटर रुक जाती। ठीक उसी पल विभाजित वलय बदल देता है कि कुंडली का कौन सा आधा हिस्सा किस ब्रश को छुएगा, इसलिए घूमना एक ही दिशा में चलता रहता है।',
        },
      },
    ],
  },
  layout: {
    offset: [0, 0.1, 0],
    trayY: -1.0,
    trayZ: 0.8,
    trayHalfWidth: 0.9,
    explore: { dist: 5.0, y: -0.1, theta: 0.5, phi: 1.22 },
    tear: { dist: 6.8, y: 0.0, theta: 0.45, phi: 1.24 },
    rebuild: { dist: 6.6, y: -0.15, theta: 0.3, phi: 1.26 },
    done: { dist: 6.2, y: -1.1, theta: 0.5, phi: 1.36 },
  },
  parts: [
    {
      id: 'magnets',
      shape: 'motor_magnets',
      order: 1,
      name: { en: 'Field magnets', hi: 'क्षेत्र चुंबक' },
      color: '#7cc4ff',
      roughness: 0.4,
      metalness: 0.4,
      position: [0, 0, 0],
      explodeOffset: [-0.15, 0.25, -1.0],
      what: {
        en: 'Two curved permanent magnets facing each other, north on one side and south on the other.',
        hi: 'आमने-सामने लगे दो घुमावदार स्थायी चुंबक, एक ओर उत्तर ध्रुव और दूसरी ओर दक्षिण।',
      },
      why: {
        en: 'They fill the gap with a steady magnetic field. Current by itself does nothing useful; it only feels a force when it sits inside a field.',
        hi: 'ये बीच की जगह को एक स्थिर चुंबकीय क्षेत्र से भर देते हैं। अकेली धारा कुछ नहीं करती; बल तभी लगता है जब वह किसी क्षेत्र के भीतर हो।',
      },
      physics: {
        en: 'The curved faces keep the field pointing straight across the gap wherever the coil happens to be, so the turning force stays strong through the whole rotation.',
        hi: 'घुमावदार सतहें क्षेत्र को पूरे अंतराल में सीधा बनाए रखती हैं, कुंडली चाहे कहीं भी हो, जिससे घुमाने वाला बल पूरे चक्कर में मज़बूत बना रहता है।',
      },
      ifMissing: {
        en: 'No magnetic field, so no force on the coil. Current flows and the motor just sits there getting warm.',
        hi: 'चुंबकीय क्षेत्र नहीं, तो कुंडली पर कोई बल नहीं। धारा बहती रहेगी और मोटर बस गर्म होकर खड़ी रहेगी।',
      },
      quiz: {
        q: {
          en: 'A current-carrying wire feels a force only when it is…',
          hi: 'धारावाही तार पर बल तभी लगता है जब वह…',
        },
        options: {
          en: [
            'Very long',
            'Inside a magnetic field',
            'Made of copper',
            'Carrying alternating current',
          ],
          hi: [
            'बहुत लंबा हो',
            'चुंबकीय क्षेत्र के भीतर हो',
            'ताँबे का बना हो',
            'प्रत्यावर्ती धारा ले जा रहा हो',
          ],
        },
        answer: 1,
      },
    },
    {
      id: 'coil',
      shape: 'motor_coil',
      order: 2,
      name: { en: 'Armature coil', hi: 'आर्मेचर कुंडली' },
      color: '#c8743a',
      roughness: 0.42,
      metalness: 0.6,
      spinAxis: 'x',
      position: [0, 0, 0],
      explodeOffset: [0, 1.0, 0.25],
      what: {
        en: 'A rectangular loop of insulated copper wire, free to turn on a shaft between the magnets.',
        hi: 'विद्युतरोधी ताँबे के तार का आयताकार लूप, जो चुंबकों के बीच धुरी पर घूम सकता है।',
      },
      why: {
        en: 'This is the part that actually moves. Its two long sides carry current in opposite directions, so they get pushed opposite ways: one up, one down. That pair of pushes is a turning effect.',
        hi: 'यही भाग वास्तव में घूमता है। इसकी दोनों लंबी भुजाओं में धारा विपरीत दिशाओं में बहती है, इसलिए उन पर उल्टे बल लगते हैं: एक ऊपर, दूसरा नीचे। यही जोड़ी घुमाने का काम करती है।',
      },
      physics: {
        en: "Fleming's left-hand rule gives the direction: point the first finger along the field and the second along the current, and the thumb shows the force. Two opposite forces on opposite sides make a couple, which is torque.",
        hi: 'फ़्लेमिंग का वाम-हस्त नियम दिशा बताता है: तर्जनी क्षेत्र की ओर, मध्यमा धारा की ओर, तो अंगूठा बल दिखाता है। दोनों ओर लगे विपरीत बल एक बल-युग्म बनाते हैं, यही बल आघूर्ण है।',
      },
      ifMissing: {
        en: 'Nothing for the field to push on. The motor cannot turn at all.',
        hi: 'क्षेत्र को धकेलने के लिए कुछ नहीं बचता। मोटर घूम ही नहीं सकती।',
      },
      quiz: {
        q: {
          en: 'Why do the two long sides of the coil get pushed in opposite directions?',
          hi: 'कुंडली की दोनों लंबी भुजाएँ विपरीत दिशाओं में क्यों धकेली जाती हैं?',
        },
        options: {
          en: [
            'They are different lengths',
            'The field is stronger on one side',
            'The current runs through them in opposite directions',
            'One side is heavier than the other',
          ],
          hi: [
            'उनकी लंबाई अलग-अलग है',
            'एक ओर क्षेत्र अधिक प्रबल है',
            'उनमें धारा विपरीत दिशाओं में बहती है',
            'एक भुजा दूसरी से भारी है',
          ],
        },
        answer: 2,
      },
    },
    {
      id: 'commutator',
      shape: 'motor_commutator',
      order: 3,
      name: { en: 'Split-ring commutator', hi: 'विभक्त वलय दिक्परिवर्तक' },
      color: '#ffb547',
      roughness: 0.25,
      metalness: 0.85,
      spinAxis: 'x',
      position: [-0.52, 0, 0],
      explodeOffset: [-0.95, 0.55, 0.2],
      what: {
        en: 'A metal ring sliced into two halves, one joined to each end of the coil, turning with the shaft.',
        hi: 'धातु का वलय दो हिस्सों में कटा हुआ, हर हिस्सा कुंडली के एक सिरे से जुड़ा, और धुरी के साथ घूमता है।',
      },
      why: {
        en: 'Without it the motor would swing half a turn and stop dead. Once the coil passes the vertical, the forces would start pushing it back the way it came.',
        hi: 'इसके बिना मोटर आधा चक्कर घूमकर रुक जाती। कुंडली के खड़ी स्थिति पार करते ही बल उसे वापस उसी दिशा में धकेलने लगते।',
      },
      physics: {
        en: 'Every half turn the two halves swap brushes, which reverses the current in the coil. The force flips with it, so the push always keeps the coil going the same way round.',
        hi: 'हर आधे चक्कर पर दोनों हिस्से ब्रश बदल लेते हैं, जिससे कुंडली में धारा की दिशा उलट जाती है। बल भी उसके साथ उलट जाता है, इसलिए धक्का हमेशा कुंडली को एक ही दिशा में घुमाता रहता है।',
      },
      ifMissing: {
        en: 'The coil turns a half rotation, then the force reverses and fights it. It rocks back and forth instead of spinning.',
        hi: 'कुंडली आधा चक्कर घूमेगी, फिर बल उलटकर उसे रोकेगा। वह घूमने की जगह आगे-पीछे डोलती रहेगी।',
      },
      quiz: {
        q: {
          en: 'What does the split-ring commutator do every half rotation?',
          hi: 'विभक्त वलय दिक्परिवर्तक हर आधे चक्कर पर क्या करता है?',
        },
        options: {
          en: [
            'Reverses the current direction in the coil',
            'Increases the voltage',
            'Switches the motor off briefly',
            'Strengthens the magnets',
          ],
          hi: [
            'कुंडली में धारा की दिशा उलट देता है',
            'वोल्टता बढ़ा देता है',
            'मोटर को पल भर के लिए बंद कर देता है',
            'चुंबकों को और प्रबल कर देता है',
          ],
        },
        answer: 0,
      },
    },
    {
      id: 'brushes',
      shape: 'motor_brushes',
      order: 4,
      name: { en: 'Carbon brushes', hi: 'कार्बन ब्रश' },
      color: '#5c6472',
      roughness: 0.85,
      metalness: 0.15,
      position: [-0.52, 0, 0],
      explodeOffset: [-0.5, -0.95, 0.3],
      what: {
        en: 'Two soft carbon blocks, spring-loaded so they press against the spinning commutator.',
        hi: 'दो नरम कार्बन के टुकड़े, स्प्रिंग से दबे हुए, जो घूमते दिक्परिवर्तक से सटे रहते हैं।',
      },
      why: {
        en: 'They carry current into a part that is spinning. You cannot solder a wire to something that turns, so the connection has to slide.',
        hi: 'ये घूमते हुए भाग तक धारा पहुँचाते हैं। घूमती चीज़ पर तार नहीं जोड़ा जा सकता, इसलिए जोड़ का खिसकना ज़रूरी है।',
      },
      physics: {
        en: 'Carbon is chosen because it conducts well, is soft enough to wear away instead of grinding the commutator, and behaves as its own dry lubricant.',
        hi: 'कार्बन इसलिए चुना जाता है क्योंकि यह अच्छा चालक है, इतना नरम है कि दिक्परिवर्तक को घिसने की जगह खुद घिस जाए, और सूखे स्नेहक का काम भी करता है।',
      },
      ifMissing: {
        en: 'No current reaches the spinning coil. The motor is dead however good the magnets are.',
        hi: 'घूमती कुंडली तक धारा पहुँचेगी ही नहीं। चुंबक कितने भी अच्छे हों, मोटर बंद रहेगी।',
      },
      quiz: {
        q: {
          en: 'Why are the brushes made of soft carbon?',
          hi: 'ब्रश नरम कार्बन के क्यों बनाए जाते हैं?',
        },
        options: {
          en: [
            'Carbon is magnetic',
            'It conducts, and wears away itself instead of damaging the commutator',
            'It is the cheapest material available',
            'It stops the motor spinning too fast',
          ],
          hi: [
            'कार्बन चुंबकीय होता है',
            'यह चालक है, और दिक्परिवर्तक को नुक़सान पहुँचाने की जगह खुद घिस जाता है',
            'यह सबसे सस्ता पदार्थ है',
            'यह मोटर को बहुत तेज़ घूमने से रोकता है',
          ],
        },
        answer: 1,
      },
    },
    {
      id: 'battery',
      shape: 'motor_battery',
      order: 5,
      name: { en: 'Battery', hi: 'बैटरी' },
      color: '#5ee6b0',
      roughness: 0.45,
      metalness: 0.3,
      position: [0, -0.95, 0],
      explodeOffset: [0.35, -0.85, 0.5],
      what: {
        en: 'The DC supply, wired to the two brushes.',
        hi: 'दिष्ट धारा का स्रोत, जो दोनों ब्रशों से जुड़ा होता है।',
      },
      why: {
        en: 'It pushes current one way only, which is what "DC" means. The commutator is what turns that one-way supply into a current that flips inside the coil.',
        hi: 'यह धारा को केवल एक ही दिशा में धकेलती है, "डीसी" का यही अर्थ है। दिक्परिवर्तक ही इस एकदिशीय आपूर्ति को कुंडली के भीतर दिशा बदलने वाली धारा में बदलता है।',
      },
      physics: {
        en: 'Swap the battery terminals and the current reverses everywhere, so the force reverses too and the motor spins the other way. That is how a toy car goes backwards.',
        hi: 'बैटरी के सिरे बदल दें तो हर जगह धारा उलट जाती है, बल भी उलट जाता है और मोटर उल्टी दिशा में घूमने लगती है। खिलौना कार इसी तरह पीछे चलती है।',
      },
      ifMissing: {
        en: 'No current, no force, no spin. Every other part is perfect and useless.',
        hi: 'न धारा, न बल, न घूर्णन। बाकी हर भाग सही है और बेकार है।',
      },
      quiz: {
        q: {
          en: 'What happens if you swap the two battery terminals?',
          hi: 'बैटरी के दोनों सिरे आपस में बदल दें तो क्या होगा?',
        },
        options: {
          en: [
            'The motor spins the other way round',
            'The motor spins twice as fast',
            'Nothing changes at all',
            'The commutator stops working',
          ],
          hi: [
            'मोटर उल्टी दिशा में घूमने लगेगी',
            'मोटर दोगुनी तेज़ घूमेगी',
            'कुछ भी नहीं बदलेगा',
            'दिक्परिवर्तक काम करना बंद कर देगा',
          ],
        },
        answer: 0,
      },
    },
  ],
}
