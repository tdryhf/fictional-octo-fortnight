// Every word on screen, in one place, so it can be changed without touching code.
// Anything marked PLACEHOLDER was invented for the first deck and needs the real name or line.
export const content = {
  school: 'Heritage Xperiential Learning School',
  className: 'Class 8I',
  theme: 'Past vs Future: Breaking Stereotypes',
  date: 'Friday, 11 December 2026 · 9:05 AM · MP Hall',

  prayer: {
    kicker: 'Class 8I Assembly',
    title: 'Morning Prayer',
    instruction: 'Please stand, fold your hands and close your eyes',
    lines: [
      'Thank you for this new morning,',
      'for our teachers, families and friends.',
      'Give us open minds to see each other clearly,',
      'kind hearts to treat everyone as equal,',
      'and the courage to be who we truly are.',
      'Help us learn well and do good today.',
    ],
    closing: 'Let us all say together: Peace be with all.',
  },

  thought: {
    quote: 'You are more than anyone’s first impression. Every choice you make can open a door they never imagined for you.',
    author: '',
    hi: 'तुम किसी की पहली राय से कहीं ज़्यादा हो। तुम्हारा हर चुनाव वह दरवाज़ा खोल सकता है, जिसकी उन्होंने कल्पना भी नहीं की।',
    fr: 'Tu es bien plus que la première impression des autres. Chacun de tes choix peut ouvrir une porte qu’ils n’avaient pas imaginée pour toi.',
  },

  roleplay: {
    title: 'Role Play',
    subtitle: 'A scene by Class 8I',            // PLACEHOLDER: the scene's real title (script not received yet)
    cast: [],                                   // PLACEHOLDER: e.g. [{ role: 'Dadi', name: '...' }]
    labels: ["GIRLS CAN'T DO SCIENCE", "BOYS DON'T CRY", "COOKING IS A GIRL'S JOB", "ART CAN'T BE A CAREER",
      "GRANDPARENTS CAN'T USE TECH", 'DOCTOR OR ENGINEER', 'LOG KYA KAHENGE?', 'BE NORMAL', 'GIRLS → KITCHEN',
      'TOO QUIET', 'TOO LOUD', 'NOT SPORTY', 'TOPPER', 'BACKBENCHER'],
  },

  band: {
    title: 'MAKE THE BAND',
    tagline: 'Choose a sound. Make it yours.',
    youtubeUrl: '', // Add the confirmed performance or backing-track URL when it is available.
  },

  dance: { title: 'DANCE' },

  thanks: {
    title: 'Thank you, Class 8I Assembly.',
    line: '',
    by: '',
  },

  anthem: { call: 'Please stand for the National Anthem', title: 'Jana Gana Mana', titleHi: 'जन गण मन' },
};
