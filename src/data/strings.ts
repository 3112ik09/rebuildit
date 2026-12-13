import type { Lang } from '../types'

const S = {
  tagline: { en: 'Learn science by putting things back together', hi: 'चीज़ों को फिर से जोड़कर विज्ञान सीखें' },
  pickObject: { en: 'Pick something to take apart', hi: 'खोलने के लिए कुछ चुनें' },
  openIt: { en: 'Open', hi: 'खोलें' },
  start: { en: 'Start', hi: 'शुरू करें' },
  comingSoon: { en: 'Coming soon', hi: 'जल्द आ रहा है' },
  scanObject: { en: 'Scan a real object', hi: 'असली चीज़ स्कैन करें' },
  parts: { en: 'parts', hi: 'भाग' },

  explore: { en: 'Explore', hi: 'देखें' },
  tearApart: { en: 'Tear apart', hi: 'खोलें' },
  rebuild: { en: 'Rebuild', hi: 'जोड़ें' },

  seeItWorking: { en: 'See it working', hi: 'चलता हुआ देखें' },
  stopRun: { en: 'Stop', hi: 'रोकें' },
  howItWorks: { en: 'How it works', hi: 'यह कैसे काम करता है' },

  machineSound: { en: 'Machine sound', hi: 'मशीन की आवाज़' },
  swipeHint: { en: 'Swipe the card, or use ‹ ›, to move through the steps', hi: 'कार्ड को स्वाइप करें, या ‹ › से चरण बदलें' },
  minimise: { en: 'Minimise the notes', hi: 'नोट्स छोटा करें' },
  expand: { en: 'Open the notes', hi: 'नोट्स खोलें' },
  back: { en: 'Back', hi: 'पीछे' },

  tapAPart: { en: 'Tap any part to learn what it does', hi: 'किसी भी भाग पर टैप करें और जानें वह क्या करता है' },
  tearApartHint: { en: 'Tap a part to see what happens without it', hi: 'किसी भाग पर टैप करें और देखें उसके बिना क्या होगा' },
  shakeHint: { en: 'Tip: shake your phone to blow it apart', hi: 'टिप: फ़ोन हिलाएँ और पंखा बिखर जाएगा' },
  explodeBtn: { en: 'Tear apart', hi: 'खोलें' },
  assembleBtn: { en: 'Put back', hi: 'वापस जोड़ें' },
  startRebuilding: { en: 'Start rebuilding', hi: 'जोड़ना शुरू करें' },

  placeNext: { en: 'Place the', hi: 'अब लगाएँ' },
  next: { en: 'next', hi: '' },
  dragOrTap: { en: 'Drag it in, or tap the part then tap the glowing slot', hi: 'खींचकर लाएँ, या भाग पर टैप करें फिर चमकते खाँचे पर टैप करें' },
  notYet: { en: 'Not yet! First place the', hi: 'अभी नहीं! पहले लगाएँ' },
  wrongSlot: { en: 'That slot belongs to another part', hi: 'यह खाँचा किसी और भाग का है' },
  placed: { en: 'Nice!', hi: 'बढ़िया!' },

  what: { en: 'What', hi: 'क्या' },
  why: { en: 'Why', hi: 'क्यों' },
  physics: { en: 'Physics', hi: 'विज्ञान' },
  withoutIt: { en: 'Without it', hi: 'इसके बिना' },
  readAloud: { en: 'Read aloud', hi: 'सुनें' },
  stopReading: { en: 'Stop', hi: 'रोकें' },
  close: { en: 'Close', hi: 'बंद करें' },
  continue: { en: 'Continue', hi: 'आगे बढ़ें' },
  quickCheck: { en: 'Quick check', hi: 'छोटा सवाल' },
  correct: { en: 'Correct!', hi: 'सही!' },
  notQuite: { en: 'Not quite.', hi: 'ठीक नहीं।' },
  theAnswerIs: { en: 'The answer is', hi: 'सही जवाब है' },

  youScored: { en: 'You scored', hi: 'आपका स्कोर' },
  youLearned: { en: 'You learned', hi: 'आपने सीखा' },
  replay: { en: 'Try again', hi: 'फिर से' },
  home: { en: 'Home', hi: 'होम' },

  cameraTitle: { en: 'Camera recognition', hi: 'कैमरा पहचान' },
  cameraBody: {
    en: 'Point the phone at a real fan and the lesson opens itself. This runs an on-device vision model, and it is being built in the prototype round. Everything you can tap in this demo is real and working today.',
    hi: 'फ़ोन को असली पंखे की ओर करें और पाठ खुद खुल जाएगा। यह फ़ोन पर ही चलने वाले विज़न मॉडल से होगा, जिसे प्रोटोटाइप राउंड में बनाया जा रहा है। इस डेमो में जो भी टैप कर सकते हैं, वह आज असल में काम करता है।',
  },
  roadmapTitle: { en: 'Being built next', hi: 'आगे बन रहा है' },
  roadmap: {
    en: [
      'Camera scan with an on-device vision model',
      'Offline AI tutor, a local LLM on the phone',
      'Ask questions by voice in Hindi or English',
      'More objects: mixer, geyser, induction cooktop',
    ],
    hi: [
      'फ़ोन पर ही विज़न मॉडल से कैमरा स्कैन',
      'ऑफ़लाइन AI शिक्षक, फ़ोन पर स्थानीय LLM',
      'हिंदी या अंग्रेज़ी में आवाज़ से सवाल',
      'और चीज़ें: मिक्सर, गीज़र, इंडक्शन चूल्हा',
    ],
  },
  gotIt: { en: 'Got it', hi: 'समझ गया' },
  liveNow: { en: 'Working now', hi: 'अभी चल रहा है' },
  tiltOn: { en: 'Tilt to look', hi: 'झुकाकर देखें' },
} satisfies Record<string, Record<Lang, string | string[]>>

export type StringKey = keyof typeof S

export function t(key: StringKey, lang: Lang): string {
  return S[key][lang] as string
}
export function tList(key: StringKey, lang: Lang): string[] {
  return S[key][lang] as string[]
}
