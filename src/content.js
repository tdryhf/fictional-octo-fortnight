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

  // THOUGHT OF THE DAY (English only). PLACEHOLDER paragraph: replace `paragraph` with the real one when it arrives;
  // it wraps itself. `last` is the big closing line (keep it short), `author` the credit line.
  thought: {
    title: 'Thought of the Day',
    paragraph: 'Stereotypes often lead people to judge others without truly knowing them. ' +
      'Every individual has their own abilities, thoughts and qualities that make them unique. ' +
      'No one should be defined by assumptions or general opinions.',
    last: 'True understanding comes from looking beyond stereotypes and respecting everyone for who they are.',
    author: '',
  },

  // SKITS (two role plays: skit 1 before the band, skit 2 after it). PLACEHOLDER titles until the scripts arrive.
  // Each phrase pair is a stereotype from the PAST and its rewrite in the PRESENT: the seam on screen rewrites one into the other.
  skits: [
    { hero: 'SKIT 1', name: 'Past vs Present', mood: 'cyan',
      pairs: [["BOYS DON'T CRY", 'BOYS CAN CRY'], ["GIRLS CAN'T CODE", 'GIRLS SHIP CODE'], ['ART IS NOT A CAREER', 'ART IS A CAREER'],
        ['DOCTOR OR ENGINEER', 'BE ANYTHING'], ['LOG KYA KAHENGE?', 'LET THEM TALK'], ['BE NORMAL', 'BE YOU']] },
    { hero: 'SKIT 2', name: 'Old Rules, New Roles', mood: 'magenta',
      pairs: [["COOKING IS A GIRL'S JOB", "COOKING IS EVERYONE'S JOB"], ["GRANDPARENTS CAN'T USE TECH", 'DADI HAS A CHANNEL'],
        ['MATHS IS FOR BOYS', 'MATHS IS FOR ANYONE'], ['DANCE IS FOR GIRLS', 'DANCE IS FOR ANYONE'],
        ["GIRLS DON'T PLAY CRICKET", 'GIRLS PLAY CRICKET'], ['KNOW YOUR PLACE', 'MAKE YOUR PLACE']] },
  ],

  // BACKDROPS shown right after each skit (one click per picture). Drop the pictures in public/media/backdrops/
  // and list them here, e.g. ['media/backdrops/kitchen.jpg', 'media/backdrops/hall.jpg']. An empty list skips the slide.
  // In an emergency, drag a picture onto the window while a backdrop slide is up: it is added at once (until reload).
  backdrops: {
    skit1: [],
    skit2: [],
  },

  // THE BAND: a concert stage. The title rises, then each instrument rides up on its lift under a spotlight.
  // Put the backing track at public/media/band/track.mp3 (or list another path first). P plays/pauses; the button does too.
  band: {
    kicker: 'Class 8I presents',
    hero: 'THE BAND',
    labels: { drums: 'Drums', guitar: 'Guitar', bass: 'Bass', vocals: 'Vocals' },   // captions under the gear
    track: ['media/band/track.mp3', 'media/band/track.m4a', 'media/band/track.wav', 'media/band/track.ogg'],
    bpm: 101,                                   // only drives the simulated beat when there is no file yet
  },

  // DANCE: one dance. Put its music at public/media/dance/track.mp3 (P plays/pauses, or the button).
  dance: {
    title: 'Dance',
    hero: 'DANCE',
    track: ['media/dance/track.mp3', 'media/dance/track.m4a', 'media/dance/track.wav', 'media/dance/track.ogg'],
    bpm: 112,
  },

  thanks: {
    title: 'Thank You',
    line: "Stereotypes are only old habits. Today we broke a few. Tomorrow is ours to write.",
    by: 'Class 8I Assembly',
  },

  anthem: { call: 'Please stand for the National Anthem', title: 'Jana Gana Mana', titleHi: 'जन गण मन' },
};
