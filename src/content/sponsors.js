// src/content/sponsors.js
// Sponsors, partners and donors, plus the "become a sponsor" copy.
//
// ONLY ENTRIES WITH confirmed: true APPEAR ON THE SITE.
// Everything below was carried over from Hack@URI 2026 and is switched off.
// When an organization confirms for this year, change its line to
// confirmed: true (and update its tier if that changed). To add a new one, copy
// a line and put the logo file in public/images/sponsors/.

// Tiers, in the order they are displayed. An empty tier is not shown.
export const SPONSOR_TIERS = [
  { id: 'platinum', label: 'Platinum Sponsor' },
  { id: 'gold', label: 'Gold Sponsors' },
  { id: 'silver', label: 'Silver Sponsors' },
  { id: 'bronze', label: 'Bronze Sponsors' },
  { id: 'partner', label: 'Partners' },
];

export const SPONSORS = [
  // ── Platinum ────────────────────────────────────────────────────────────────────
  { name: 'yconic', tier: 'platinum', logo: '/images/sponsors/yconic.png', url: 'https://yconic.ai/', confirmed: true },
  { name: 'privisocial', tier: 'platinum', logo: '/images/sponsors/privisocial.png', url: 'https://privisocial.com/', confirmed: true },

  // ── Gold ────────────────────────────────────────────────────────────────────
  { name: 'Rise Up', tier: 'gold', logo: '/images/sponsors/riseup.png', url: 'https://rise-upinnovation.org/', confirmed: true },
  {
    name: 'Joel Steele',
    tier: 'gold',
    logo: '/images/sponsors/joel_steele.png',
    url: 'https://a.co/d/0i7Dv66r',
    confirmed: true,
    // Shown in a tooltip when visitors hover or focus the logo.
    hoverNote:
      'Joel is promoting his book, which helps younger people get a head start in life. He will have copies of his book at the event discounted to $15 for attendees!',
  },

  // ── Silver ──────────────────────────────────────────────────────────────────
  { name: 'Amazon', tier: 'silver', logo: '/images/sponsors/amazon.png', url: 'https://aws.amazon.com/', confirmed: true },
  { name: 'Brightstar', tier: 'silver', logo: '/images/sponsors/brightstar.png', url: 'https://www.brightstarlottery.com/', confirmed: true },
  { name: 'Innovation Labs', tier: 'silver', logo: '/images/sponsors/innovation_labs.png', url: 'https://web.uri.edu/innovate/', confirmed: true },
  { name: 'URI College of Business', tier: 'silver', logo: '/images/sponsors/uri_CoB.png', url: 'https://web.uri.edu/business/', confirmed: true },


  // ── Bronze ──────────────────────────────────────────────────────────────────
  { name: 'First Point Power', tier: 'bronze', logo: '/images/sponsors/first_point_power.png', url: 'https://www.firstpointpower.com/', confirmed: true },
  { name: 'American Systems', tier: 'bronze', logo: '/images/sponsors/american_systems.png', url: 'https://www.americansystems.com/', confirmed: true },
  { name: 'URI CCEE', tier: 'bronze', logo: '/images/sponsors/uri_CCEE.png', url: 'https://career.uri.edu/', confirmed: true },
  { name: 'Toray Plastics (America) Inc.', tier: 'bronze', logo: '/images/sponsors/toray.png', url: 'https://www.toraytpa.com/', confirmed: true },

  // ── Partners ────────────────────────────────────────────────────────────────
  { name: 'MLH', tier: 'partner', logo: '/images/sponsors/mlh.png', url: 'https://mlh.io/', confirmed: true },
  { name: 'Pure Buttons', tier: 'partner', logo: '/images/sponsors/pure_buttons.png', url: 'https://mlh.link/MLH-PureButtons-hackathons', confirmed: true },
  { name: 'Monster Energy', tier: 'partner', logo: '/images/sponsors/monster.png', url: 'https://www.monsterenergy.com/en-us/', confirmed: true },
  { name: 'URI College of Arts and Sciences', tier: 'partner', logo: '/images/sponsors/uri_CaS.png', url: 'https://web.uri.edu/artsci/', confirmed: true },
];

// Individual donors, listed by name. Same rule: only confirmed: true is shown.
export const DONORS = [
  { name: '', confirmed: false },
];

// Copy for the section. `emptyState` is shown until the first confirmation.
export const SPONSORS_COPY = {
  title: 'Sponsors, Partners & Donors',
  lead: 'Hack@URI is made possible by the organizations and people who believe in student builders.',
  emptyState: {
    title: 'Our 2027 crew is assembling',
    body: "We're confirming this year's sponsors and partners now and will announce them here soon.",
  },
  donorsTitle: 'Our Generous Donors',
};

// "Become a sponsor" block shown under the logos.
export const SPONSORSHIP = {
  title: 'Sponsor Hack@URI 2027',
  lead: 'Partner with us to support the next generation of builders. Sponsorship is available at several levels, and we are happy to shape a package around your goals.',
  contactTitle: 'Interested in Sponsoring?',
  contactBody: 'Reach out to us to learn more about our sponsorship opportunities.',
  // Sponsorship info site (More Information button).
  infoUrl: 'https://sponsor.hackaturi.com',
  infoLabel: 'More Information',
  // When false, the logo crawl only moves when the visitor scrubs it.
  autoScroll: true,
};
