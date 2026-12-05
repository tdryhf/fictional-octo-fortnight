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

  thought: { quote: "You were born an original. Don't die a copy.", author: 'John Mason' },

  roleplay: {
    title: 'Role Play',
    subtitle: 'A scene by Class 8I',            // PLACEHOLDER: the scene's real title (script not received yet)
    cast: [],                                   // PLACEHOLDER: e.g. [{ role: 'Dadi', name: '...' }]
    labels: ["GIRLS CAN'T DO SCIENCE", "BOYS DON'T CRY", "COOKING IS A GIRL'S JOB", 'ART IS NOT A REAL CAREER',
      "GRANDPARENTS CAN'T USE TECH", 'DOCTOR OR ENGINEER', 'LOG KYA KAHENGE?', 'BE NORMAL', 'GIRLS → KITCHEN',
      'TOO QUIET', 'TOO LOUD', 'NOT SPORTY', 'TOPPER', 'BACKBENCHER'],
  },

  band: {
    name: 'The Rewind Band',                    // PLACEHOLDER (invented for the first deck)
    song: 'Break the Mould',                    // PLACEHOLDER
    blurb: 'An original song by Class 8I. It opens with an old-style tune and switches to a modern beat.',
    members: [                                  // PLACEHOLDER names
      { role: 'Vocals', name: 'Aarav Mehta', instrument: 'mic' },
      { role: 'Guitar', name: 'Ishita Kapoor', instrument: 'guitar' },
      { role: 'Keyboard', name: 'Kabir Singh', instrument: 'keys' },
      { role: 'Drums', name: 'Meher Arora', instrument: 'drums' },
    ],
    tagline: 'Every instrument, every role, open to everyone',
    myths: { guitar: 'Rock is for boys', keys: 'Music is just a hobby', mic: "Boys don't sing", drums: "Girls don't drum" },
    stamp: 'Stay in your lane',
  },

  dance: {
    title: 'Dance: Then & Now',
    parts: [
      { era: 'THEN', style: 'Classical Kathak', line: 'Graceful steps from our heritage' },
      { era: 'BRIDGE', style: 'Retro Bollywood', line: "Our parents' favourite beats" },
      { era: 'NOW', style: 'Modern Hip-hop', line: 'Bold moves for a new generation' },
    ],
    dancers: ['Riya Batra', 'Arjun Nair', 'Saanvi Gupta', 'Dev Malhotra', 'Tara Khanna', 'Vihaan Joshi'], // PLACEHOLDER
  },

  thanks: {
    title: 'Thank You',
    line: "The future has no stereotypes. Let's build it together.",
    by: 'Presented by Class 8I',
  },

  anthem: { call: 'Please stand for the National Anthem', title: 'Jana Gana Mana', titleHi: 'जन गण मन' },
};
