// src/content/whyJoin.js
// "Why Join Hack@URI?" section: a short pitch, benefit list, and numbers strip.
//
//   icon  a key of REASON_ICONS in src/sections/WhyJoin.jsx

export const WHY_JOIN_INTRO = {
  title: 'Why Join Hack@URI?',
  lead: 'One weekend, a lot to take home.',
  // Pitch paragraphs shown beside the benefit list.
  pitch: [
    'Hackathons are one of the fastest ways to grow as a builder! You pick a problem, team up, and ship something real before the weekend is over.',
    'At Hack@URI, you get mentors, workshops, tracks, and a welcoming crew around you! Bring an idea, find a team, and leave with a project, new skills, and people you will actually keep in touch with!',
  ],
  cta: 'Register for Hack@URI 2027!',
};

export const REASONS = [
  {
    icon: 'build',
    title: 'Build real-world projects',
    body: 'Turn an idea into a working project in a weekend and leave with something for your portfolio.',
  },
  {
    icon: 'people',
    title: 'Meet students from different universities',
    body: 'Team up with hackers from other schools and make friends you would never meet in class.',
  },
  {
    icon: 'learn',
    title: 'Learn new technologies',
    body: 'Try the tools, languages, and platforms you have not had a chance to use yet.',
  },
  {
    icon: 'network',
    title: 'Network with professionals',
    body: 'Talk with mentors, judges, and sponsors who work in the industry every day.',
  },
  {
    icon: 'workshop',
    title: 'Attend workshops and get hands-on',
    body: 'Pick up new skills in workshops, then put them to use on your project right away.',
  },
  {
    icon: 'prize',
    title: 'Compete for prizes',
    body: 'Submit your project to a track and compete for prizes.',
  },
  {
    icon: 'community',
    title: 'Welcoming for every experience level',
    body: 'First hackathon or fiftieth, you belong here. Come as you are and we will help you get started.',
  },
];

// Numbers from the most recent Hack@URI. Update after each event.
export const STATS = {
  heading: 'Hack@URI 2026 by the numbers',
  items: [
    { value: '200+', label: 'Hackers' },
    { value: '60+', label: 'Universities' },
    { value: '40', label: 'Projects submitted' },
  ],
};
