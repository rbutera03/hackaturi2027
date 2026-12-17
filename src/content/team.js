// src/content/team.js
// The organizing team, grouped into the tabs shown in the Team section.
//
// Each member: name, avatar (file under public/images/team-photos/), and
// optionally role, major, classYear, funFact, linkedin, github.
// Leave a field out (or empty) and it simply is not shown.
//
// NOTE: this is the Hack@URI 2026 roster, carried over unchanged. Replace it
// with the 2027 team before launch (see docs/yearly-update-checklist.md).

export const TEAM_TITLE = 'Meet the Crew';

// Used when a member has no photo yet.
export const TEAM_FALLBACK_AVATAR = '/images/team-photos/rhody_filler_image.jpg';

export const TEAM_GROUPS = [
  {
    id: 'leadership',
    label: 'Leadership',
    members: [
      {name: 'Ayishat Oguntade',
        avatar: '/images/team-photos/execs/ayishat.jpg',
        role: 'Co-Director', 
        major: 'Computer Science B.S', 
        classYear: '2027', 
        funFact: 'I have a cat named Bruno', 
        linkedin: 'https://www.linkedin.com/in/ayishat-oguntade-0a8454202/', 
        github: ''
      },
      {name: 'Kat Toolan', 
        avatar: '/images/team-photos/execs/kat.jpg',
        role: 'Co-Director', 
        major: 'Computer Science, Data Science, Chinese', 
        classYear: '2027', funFact: 'I am trained in archery', 
        linkedin: 'https://www.linkedin.com/in/kat-toolan/', 
        github: 'https://github.com/hellosmallkat' 
      }
    ],
  },  
  {
    id: 'marketing-outreach',
    label: 'Marketing & Outreach',
    members: [
      {name: 'Nathan Azevedo', 
        avatar: '/images/team-photos/market/nathan.png', 
        role: 'Lead', 
        major: 'Computer Science', 
        classYear: '2028', 
        funFact: 'I am a mascot for a school', 
        linkedin: 'https://www.linkedin.com/in/nathan-azevedo-152196372/', 
        github: '' 
      },
      {name: 'Aisha Alabede', 
        avatar: '/images/team-photos/market/aisha.jpeg', 
        role: '', 
        major: 'Data Science, Africana Studies ', 
        classYear: '2026', 
        funFact: '', 
        linkedin: '', 
        github: '' 
      },
      {name: 'John Cullinane', 
        avatar: '/images/team-photos/market/john.png', 
        role: '', 
        major: 'Computer Science', 
        classYear: '2027', 
        funFact: 'I can type more than 130 WPM', 
        linkedin: 'https://www.linkedin.com/in/john-cullinane-33442724a/', 
        github: '' 
      },
      {name: 'Roquibat Adetunji', 
        avatar: '/images/team-photos/market/roquibat.jpg', 
        role: '', 
        major: 'Computer Science', 
        classYear: '2027', 
        funFact: 'I\'m double jointed', 
        linkedin: '', 
        github: '' 
      }
    ],
  },
  {
    id: 'tech-dev',
    label: 'Tech Dev',
    members: [
      {name: 'Ryan Butera', 
        avatar: '/images/team-photos/tech/ryan.jpg', 
        role: 'Lead', 
        major: 'Data Science M.S.', 
        classYear: '2028', 
        funFact: 'I have over 1,000 hours on Stardew Valley', 
        linkedin: 'https://www.linkedin.com/in/ryan-butera', 
        github: 'https://github.com/rbutera03' 
      },
      {name: 'Jonathan Pizzo', 
        avatar: '/images/team-photos/tech/jon.jpeg', 
        role: '', 
        major: 'Computer Science', 
        classYear: '2028', 
        funFact: '', 
        linkedin: '', 
        github: '' 
      }
    ],
  },

  {
    id: 'sponsorship',
    label: 'Sponsorship',
    members: [
      {name: 'Olivia Clark', 
        avatar: '/images/team-photos/sponsor/liv.jpeg', 
        role: 'Lead', 
        major: 'Chemical Engineering', 
        classYear: '2028', 
        funFact: 'I main Pikachu in Super Smash Bros Ultimate', 
        linkedin: 'https://www.linkedin.com/in/oliviamarieclark', 
        github: '' 
      },
      { name: 'Meghan Andrews', 
        avatar: '/images/team-photos/sponsor/meghan.jpg', 
        role: '', major: 'Computer Science', 
        classYear: '2026', 
        funFact: 'I train and compete with my dogs in agility competitions', 
        linkedin: 'https://www.linkedin.com/in/meghan-andrews22', 
        github: 'https://github.com/mandrews12' 
      },
      {name: 'McKenzie Allen', 
        avatar: '/images/team-photos/sponsor/mckenzie.jpeg', 
        role: '', 
        major: 'Data Science', 
        classYear: '2027', 
        funFact: 'I\'m a big lego fan', 
        linkedin: '', 
        github: '' 
      },
      {name: 'Evan Aramayo', 
        avatar: '/images/team-photos/sponsor/evan.jpeg', 
        role: '', 
        major: 'Computer Science', 
        classYear: '2027', 
        funFact: 'I can do a rainbow flick with a soccer ball', 
        linkedin: '', 
        github: '' 
      }
    ],
  },
  {
    id: 'logistics',
    label: 'Logistics',
    members: [
      {name: 'Kat Toolan', 
        avatar: '/images/team-photos/execs/kat.jpg',
        role: 'Lead', 
        major: 'Computer Science, Data Science, Chinese', 
        classYear: '2027', funFact: 'I am trained in archery', 
        linkedin: 'https://www.linkedin.com/in/kat-toolan/', 
        github: 'https://github.com/hellosmallkat' 
      },
      {name: 'Zuni Smiling Perez', 
        avatar: '/images/team-photos/logistic/zuni.jpg', 
        role: '', 
        major: 'Chemistry B.S.', 
        classYear: '2028', 
        funFact: 'Freshman year I hid around 800 easter eggs all over URI Kingston campus', 
        linkedin: 'https://www.linkedin.com/in/zuni-perez/', 
        github: '' 
      },
      {name: 'Kate Ciulla', 
        avatar: '/images/team-photos/logistic/kate.jpeg', 
        role: '', 
        major: 'Computer Science', 
        classYear: '2027', 
        funFact: '', 
        linkedin: '', 
        github: '' 
      },
      {name: 'Allison Vomaska', 
        avatar: '/images/team-photos/logistic/allison.jpg', 
        role: '', 
        major: 'Computer Science', 
        classYear: '2027', 
        funFact: 'I am currently learning how to crochet', 
        linkedin: 'https://www.linkedin.com/in/allison-vomaska-28a58929b/', 
        github: '' 
      }
    ],
  },
  {
    id: 'participant-experience',
    label: 'Participant Experience',
    members: [
      {name: 'Cheenie Ricafort', 
        avatar: '/images/team-photos/participant/cheenie.jpg', 
        role: '', 
        major: 'Computer Science', 
        classYear: '2028', 
        funFact: 'I\'ve pet a capybara before, and surprisingly, they feel like hay!', 
        linkedin: 'https://www.linkedin.com/in/cheenie-ricafort', 
        github: '' 
      },
      {name: 'Malcolm Thorp', 
        avatar: '/images/team-photos/participant/malcolm.png', 
        role: '', 
        major: 'Computer Science B.S., Political Science', 
        classYear: '2027', 
        funFact: 'I have spent half my life on Minecraft', 
        linkedin: 'https://www.linkedin.com/in/malcolm-thorp/ ', 
        github: '' 
      }
    ],
  },
];
