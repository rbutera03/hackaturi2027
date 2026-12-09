// src/content/launchpad.js
// The Hack@URI × Yconic Startup Launchpad: the second tab at the top of the
// Tracks section. Every word shown on that tab is in this file.
//
// Set `enabled: false` in a year without a Launchpad. The two tabs at the top
// of the Tracks section then disappear, along with the Launchpad paragraph in
// the "?" note, and only the tracks are shown.
//
// The event dates are written out inside this copy ("March 6–7"), so update
// them here as well when the dates change.

export const LAUNCHPAD = {
  enabled: true,

  // Wherever the text below says `word`, the site shows this logo in its place.
  // Screen readers still hear the word. This covers everything except the list
  // of rules. Set `logo: null` to show the word as ordinary text.
  logo: { word: 'Yconic', src: '/images/sponsors/yconic.png' },

  // The tab at the top of the Tracks section.
  tabLabel: 'Hack@URI × Yconic Startup Launchpad',
  // Shown under the section title in place of the tracks lead.
  lead: 'Your next big idea starts here.',
  // Second paragraph of the "?" note beside the section lead (the first is
  // TRACKS_HELP in content/tracks.js). Words between ** and ** are shown bold.
  help: 'The Startup Launchpad is separate too. **Your startup project cannot be submitted to the main tracks.** To enter both, you need a second project built during the hackathon weekend.',
  // One of the theme accent colours (see content/tracks.js).
  accent: 'yellow',
  // The small bar across the top of the briefing: left side, right side.
  meta: { program: 'Startup program', status: 'Beyond the hackathon' },

  // The four buttons in the left rail, in order. The ids are used by
  // src/sections/Launchpad.jsx, so change the labels but keep the ids.
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'how', label: 'How it works' },
    { id: 'tips', label: 'Tips' },
    { id: 'rules', label: 'Rules' },
  ],

  overview: {
    title: 'Hack@URI × Yconic Startup Launchpad',
    tagline: 'From Idea to Impact.',
    hook: 'Your next big idea starts here.',
    chips: ['Validate', 'Build', 'Launch'],
    paragraphs: [
      'Have a startup idea that could change the world? The Hack@URI × Yconic Startup Launchpad is an opportunity for students to take innovative ideas beyond the traditional hackathon and begin developing real, viable businesses.',
      'Unlike a traditional hackathon, where teams build projects over one weekend, the Startup Launchpad encourages participants to begin working on their ideas before the event, validate their market, gather customer feedback, and prepare to pitch their venture during Hack@URI 2027.',
      '**You can submit to both a traditional Hack@URI track and the Yconic Startup Launchpad, but they must be two different projects.** Your traditional track project must be built during the hackathon weekend, while your Startup Launchpad project may begin beforehand.',
    ],
  },

  how: {
    title: 'How the Startup Launchpad Works',
    intro:
      "The Startup Launchpad challenges students to think like entrepreneurs. The goal isn't simply to create an impressive application; it's to identify a meaningful problem, prove that a market exists, and develop a solution with the potential to become a sustainable venture.",
    steps: [
      {
        name: 'Validate',
        title: 'Discover the opportunity',
        body: 'Research a real-world problem, identify your target customers, analyze existing solutions, and speak with potential users to determine whether your idea solves a genuine need.',
      },
      {
        name: 'Build',
        title: 'Turn your idea into something tangible',
        body: 'Develop a minimum viable product (MVP), prototype, business model, or other proof of concept. Gather feedback and continuously improve your solution.',
      },
      {
        name: 'Launch',
        title: 'Present your startup',
        body: 'Prepare a compelling pitch showcasing your solution, target market, customer validation, business potential, and plans for future development. Selected teams may have opportunities to continue developing their ideas after the event.',
      },
    ],
    note: {
      title: 'More than just a weekend:',
      body: 'You can begin working on your Startup Launchpad project before March 6–7. The additional time allows you to build a stronger foundation, test your assumptions, and prepare for your pitch.',
    },
  },

  // Numbered 01, 02, … in the order listed.
  tips: {
    title: 'Tips for Building a Successful Startup',
    intro:
      'A great startup begins with understanding people and solving problems that matter. Use these tips as a guide before the competition.',
    items: [
      {
        title: 'Start early',
        body: "Don't wait until hackathon weekend. Begin researching, interviewing users, and testing your idea as soon as possible.",
      },
      {
        title: 'Find a real market need',
        body: 'Identify a problem experienced by a specific group of people. Explain why it matters and how your idea is different from existing solutions.',
      },
      {
        title: 'Talk to potential customers',
        body: 'Gather feedback through interviews, surveys, observations, or early testing. Understand what users need before spending too much time building.',
      },
      {
        title: 'Research your competition',
        body: 'Look at competing products and alternatives. Identify their strengths, weaknesses, and the opportunity your startup could address.',
      },
      {
        title: 'Build an MVP, not a perfect product',
        body: 'Focus on the core functionality that demonstrates your solution. A working prototype is useful, but evidence of real customer demand matters too.',
      },
      {
        title: 'Think beyond the code',
        body: 'Consider pricing, revenue, costs, marketing, customer acquisition, and how your solution could operate as a business.',
      },
      {
        title: 'Use feedback to improve',
        body: 'Be open to changing your idea. Strong entrepreneurs learn from evidence and adjust their solutions.',
      },
      {
        title: 'Practice your pitch',
        body: 'Prepare to explain the problem, solution, target market, traction, competitive advantage, and next steps clearly and confidently.',
      },
    ],
  },

  // Numbered 1, 2, … in the order listed. The title is always visible; the
  // body opens when the rule is selected.
  rules: {
    title: 'Competition Rules & Guidelines',
    intro: [
      'Please review these guidelines carefully before participating. The Startup Launchpad and the traditional Hack@URI hackathon have different project development timelines.',
      '**You may submit to both a traditional Hack@URI track and the Yconic Startup Launchpad, but they must be two different projects.**',
    ],
    items: [
      {
        title: 'Startup Launchpad projects may begin before the event.',
        body: 'Participants are encouraged to begin brainstorming, researching, validating, and developing their Startup Launchpad ideas before March 6–7, 2027. Previously completed research, prototypes, customer interviews, and other relevant development work may be incorporated into their startup presentation.',
      },
      {
        title: 'Traditional hackathon projects must be started during the event.',
        body: 'If you choose to compete in one of the six traditional Hack@URI tracks, the project you submit must be newly developed during the official March 6–7 hackathon weekend. A pre-existing or previously developed project cannot be submitted as a new traditional hackathon entry.',
      },
      {
        title: 'Projects must be original and accurately represented.',
        body: 'Teams should clearly disclose existing work, external resources, third-party tools, and any materials created before the competition. Participants must not misrepresent previously completed work as having been developed during the hackathon weekend.',
      },
      {
        title: 'Respect intellectual property and ethical standards.',
        body: 'Participants must have permission to use any datasets, images, software, code, or other intellectual property incorporated into their projects. Projects must comply with applicable laws and event policies.',
      },
      {
        title: 'Prepare for judging and presentations.',
        body: 'Startup Launchpad participants should be prepared to present their problem, proposed solution, market research, customer validation, development progress, and business potential during the event.',
      },
      {
        title: 'Follow official announcements.',
        body: 'Participation requirements, team sizes, submission deadlines, pitch formats, judging criteria, and prize eligibility will be confirmed in the official program guidelines.',
      },
    ],
  },
};
