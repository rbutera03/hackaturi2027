// src/content/tracks.js
// The hackathon tracks. Add, remove or reorder entries and the Tracks section
// updates itself.
//
//   icon    a key of TRACK_ICONS in src/sections/Tracks.jsx
//   accent  one of the theme accent colours: cyan, purple, yellow, mint, pink, blue,
//           orange
//   motion  the looping animation on the selector's planet:
//           pulse, atom, orbit, spin, bounce, float, launch
//           (the rocket icon and `launch` are used by the Startup Launchpad)
//   focus   short chips drawn from the official track description

import { EVENT } from './site.js';

export const TRACKS_INTRO = {
  title: 'Choose Your Mission',
  lead: 'Six tracks, six ways to explore. Select a track to open its briefing.',
};

// The first tab at the top of the section. The second tab is the Startup
// Launchpad (content/launchpad.js); the tabs only appear while it is enabled.
export const TRACKS_TAB_LABEL = `${EVENT.title} Tracks`;

// Shown when the "?" beside the section lead is hovered, tapped or activated
// from the keyboard. `label` is what screen readers call the button. Words
// between ** and ** are shown bold. While the Startup Launchpad is enabled, its
// own paragraph (`help` in content/launchpad.js) is added underneath.
export const TRACKS_HELP = {
  label: 'How tracks and activities work',
  text: 'You can submit your project to only one main track. Activities are separate, so you can also take part in an activity.',
};

export const TRACKS = [
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    shortName: 'AI',
    icon: 'brain',
    accent: 'cyan',
    motion: 'pulse',
    tagline: 'Push the boundaries of what AI can do.',
    description:
      'Explore the power of artificial intelligence by building intelligent solutions to real-world challenges. From generative AI and machine learning to autonomous agents and automation, this track encourages hackers to push the boundaries of what AI can do.',
    focus: ['Generative AI', 'Machine learning', 'Autonomous agents', 'Automation'],
  },
  {
    id: 'quantum',
    name: 'Quantum Computing',
    shortName: 'Quantum',
    icon: 'atom',
    accent: 'purple',
    motion: 'atom',
    tagline: 'Think beyond traditional computing.',
    description:
      'Step into the future of computing! Explore quantum algorithms, simulations, and emerging technologies to develop creative solutions to complex problems. Whether you\'re new to quantum computing or already exploring the field, this track challenges you to think beyond traditional computing.',
    focus: ['Quantum algorithms', 'Simulations', 'Emerging tech'],
  },
  {
    id: 'fintech',
    name: 'Financial Technology',
    shortName: 'FinTech',
    icon: 'coins',
    accent: 'yellow',
    motion: 'orbit',
    tagline: 'Make finance smarter, safer, and more accessible.',
    description:
      'Reimagine the future of finance through technology! Build innovative solutions that make financial services smarter, safer, and more accessible. Explore digital payments, financial literacy, fraud detection, investing, and the technologies transforming how people manage money.',
    focus: ['Digital payments', 'Financial literacy', 'Fraud detection', 'Investing'],
  },
  {
    id: 'global-impact',
    name: 'Global Impact & Civic Innovation',
    shortName: 'Global Impact',
    icon: 'globe',
    accent: 'mint',
    motion: 'spin',
    tagline: 'Think globally, innovate locally.',
    description:
      'Think globally, innovate locally! Create technology-driven solutions that address real challenges facing communities around the world. From sustainability and education to accessibility and civic engagement, this track empowers hackers to build solutions that make a meaningful difference.',
    focus: ['Sustainability', 'Education', 'Accessibility', 'Civic engagement'],
  },
  {
    id: 'gaming-creative',
    name: 'Gaming & Creative Technology',
    shortName: 'Gaming & Creative',
    icon: 'gamepad',
    accent: 'pink',
    motion: 'bounce',
    tagline: 'Creativity without limits.',
    description:
      'Where imagination meets innovation! Bring your creative ideas to life through game development, interactive experiences, digital storytelling, and immersive technologies. Whether you\'re building a game, experimenting with AR/VR, or creating something entirely new, this track is all about creativity without limits.',
    focus: ['Game development', 'Interactive experiences', 'Digital storytelling', 'AR/VR'],
  },
  {
    id: 'beginner-zone',
    name: 'Beginner Zone — Open Innovation',
    shortName: 'Beginner Zone',
    icon: 'astronaut',
    accent: 'blue',
    motion: 'float',
    tagline: 'Explore, experiment, and build anything.',
    description:
      'New to hackathons? This is your space to explore, experiment, and build! The Beginner Zone welcomes projects of all kinds, giving first-time hackers the freedom to bring any idea to life. With beginner-friendly resources, workshops, and mentorship, no prior hackathon experience is necessary. Just bring your curiosity and creativity!',
    focus: ['Open innovation', 'Workshops', 'Mentorship', 'First-time hackers'],
  },
];

// Side activities that run alongside the tracks. They sit under a divider at
// the bottom of the track list and carry ACTIVITY_COPY.label instead of a
// channel number.
//
// While `comingSoon` is true the briefing is hidden behind "???" and shows
// ACTIVITY_COPY.comingSoon. When the details are ready, set comingSoon: false
// and fill in tagline, description and focus exactly like a track.
export const ACTIVITY_COPY = {
  label: 'Activity',
  comingSoon: 'More info coming soon!',
};

export const ACTIVITIES = [
  {
    id: 'cyber-ctf',
    name: 'Cybersecurity Capture the Flag',
    shortName: 'Cyber CTF',
    icon: 'shield',
    accent: 'orange',
    motion: 'pulse',
    comingSoon: false,
    tagline: 'Think like a hacker. Solve the challenge. Capture the flag.',
    description: [
      'Ready to put your cybersecurity skills to the test? Join the Hack@URI 2027 Cybersecurity Capture the Flag (CTF) Competition! A CTF is a hands-on cybersecurity challenge where participants solve security-related puzzles, investigate vulnerabilities, and uncover hidden flags to earn points.',
      'Whether you\'re a cybersecurity enthusiast, an experienced CTF competitor, or exploring ethical hacking for the first time, this is your chance to challenge yourself, build practical skills, and connect with other students!',
    ],
    focus: [
      'Cryptography',
      'Digital forensics',
      'Web security',
      'Networking',
      'Ethical hacking',
    ],
  },
];
